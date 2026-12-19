import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(rootDir, 'src');
const tempDir = path.join(rootDir, 'dist/.types-tmp');
const esmTypesDir = path.join(rootDir, 'dist/types/esm');
const cjsTypesDir = path.join(rootDir, 'dist/types/cjs');
const gpuReference = '/// <reference types="@webgpu/types" />';

function walkFiles(dir, predicate) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(fullPath, predicate));
    } else if (entry.isFile() && predicate(fullPath)) {
      files.push(fullPath);
    }
  }
  return files;
}

function toPosix(filePath) {
  return filePath.replace(/\\/g, '/');
}

function resolveRelativeSource(specifier, sourceFile) {
  const basePath = path.resolve(path.dirname(sourceFile), specifier);
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    path.join(basePath, 'index.ts'),
    path.join(basePath, 'index.tsx'),
  ];
  return candidates.find(candidate => (
    fs.existsSync(candidate) &&
    fs.statSync(candidate).isFile() &&
    !candidate.endsWith('.d.ts')
  )) ?? null;
}

function collectModuleSpecifiers(sourceFile) {
  const literals = [];
  const visit = (node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      literals.push(node.moduleSpecifier);
    } else if (ts.isExportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
      literals.push(node.moduleSpecifier);
    } else if (ts.isExternalModuleReference(node) && node.expression && ts.isStringLiteral(node.expression)) {
      literals.push(node.expression);
    } else if (
      ts.isImportTypeNode(node) &&
      ts.isLiteralTypeNode(node.argument) &&
      ts.isStringLiteral(node.argument.literal)
    ) {
      literals.push(node.argument.literal);
    }
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  return literals;
}

function rewriteDeclaration(declarationPath, sourceFilePath, content, runtimeExt) {
  const sourceFile = ts.createSourceFile(declarationPath, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const declarationRel = toPosix(path.relative(tempDir, declarationPath));
  const declarationDir = path.posix.dirname(declarationRel);
  const edits = [];

  for (const literal of collectModuleSpecifiers(sourceFile)) {
    const specifier = literal.text;
    if (!specifier.startsWith('.')) continue;

    const resolvedSource = resolveRelativeSource(specifier, sourceFilePath);
    if (!resolvedSource) {
      throw new Error(`无法解析声明模块路径: ${specifier} (${declarationPath})`);
    }

    const targetRel = toPosix(path.relative(srcDir, resolvedSource)).replace(/\.(ts|tsx)$/, '');
    const targetOut = `${targetRel}${runtimeExt}`;
    let rewritten = path.posix.relative(declarationDir, targetOut);
    if (!rewritten.startsWith('.')) rewritten = `./${rewritten}`;

    if (rewritten !== specifier) {
      edits.push({
        start: literal.getStart(sourceFile),
        end: literal.getEnd(),
        text: JSON.stringify(rewritten),
      });
    }
  }

  let rewrittenContent = content;
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    rewrittenContent = rewrittenContent.slice(0, edit.start) + edit.text + rewrittenContent.slice(edit.end);
  }

  if (!rewrittenContent.includes(gpuReference)) {
    rewrittenContent = `${gpuReference}\n${rewrittenContent}`;
  }
  return rewrittenContent;
}

function collectIndexDirs(dir) {
  const dirs = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (['node_modules', '__tests__', 'test'].includes(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);
    if (fs.existsSync(path.join(fullPath, 'index.ts')) || fs.existsSync(path.join(fullPath, 'index.tsx'))) {
      dirs.push(toPosix(path.relative(srcDir, fullPath)));
    }
    dirs.push(...collectIndexDirs(fullPath));
  }
  return dirs;
}

function writeAliasTypes(outDir, relDir, declarationExt, runtimeExt) {
  const aliasPath = path.join(outDir, `${relDir}.${declarationExt}`);
  if (fs.existsSync(aliasPath)) {
    throw new Error(`目录别名与已有类型声明冲突: ${aliasPath}`);
  }

  let target = path.posix.relative(path.posix.dirname(relDir), `${relDir}/index${runtimeExt}`);
  if (!target.startsWith('.')) target = `./${target}`;

  fs.mkdirSync(path.dirname(aliasPath), { recursive: true });
  fs.writeFileSync(
    aliasPath,
    `${gpuReference}\nexport * from ${JSON.stringify(target)};\n`,
    'utf8'
  );
}

function findSourceFile(relPath) {
  const basePath = path.join(srcDir, relPath.replace(/\.d\.ts$/, ''));
  for (const ext of ['.ts', '.tsx']) {
    if (fs.existsSync(basePath + ext)) return basePath + ext;
  }
  return null;
}

function prependGpuReference(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  if (content.includes(gpuReference)) return;
  fs.writeFileSync(filePath, `${gpuReference}\n${content}`, 'utf8');
}

if (!fs.existsSync(tempDir)) {
  throw new Error(`未找到临时声明目录: ${tempDir}`);
}

fs.rmSync(esmTypesDir, { recursive: true, force: true });
fs.rmSync(cjsTypesDir, { recursive: true, force: true });
fs.mkdirSync(esmTypesDir, { recursive: true });
fs.mkdirSync(cjsTypesDir, { recursive: true });

const declarationFiles = walkFiles(tempDir, filePath => filePath.endsWith('.d.ts'));
const indexDirs = collectIndexDirs(srcDir);

for (const declarationPath of declarationFiles) {
  const relDeclaration = toPosix(path.relative(tempDir, declarationPath));
  const sourceFilePath = findSourceFile(relDeclaration);
  if (!sourceFilePath) {
    throw new Error(`无法定位声明对应的源码文件: ${declarationPath}`);
  }

  const originalContent = fs.readFileSync(declarationPath, 'utf8');
  const baseRel = relDeclaration.slice(0, -'.d.ts'.length);

  const esmContent = rewriteDeclaration(declarationPath, sourceFilePath, originalContent, '.mjs');
  const esmPath = path.join(esmTypesDir, `${baseRel}.d.mts`);
  fs.mkdirSync(path.dirname(esmPath), { recursive: true });
  fs.writeFileSync(esmPath, esmContent, 'utf8');

  const cjsContent = rewriteDeclaration(declarationPath, sourceFilePath, originalContent, '.cjs');
  const cjsPath = path.join(cjsTypesDir, `${baseRel}.d.cts`);
  fs.mkdirSync(path.dirname(cjsPath), { recursive: true });
  fs.writeFileSync(cjsPath, cjsContent, 'utf8');
}

for (const relDir of indexDirs) {
  writeAliasTypes(esmTypesDir, relDir, 'd.mts', '.mjs');
  writeAliasTypes(cjsTypesDir, relDir, 'd.cts', '.cjs');
}

prependGpuReference(path.join(rootDir, 'dist/bundle/render.d.ts'));
prependGpuReference(path.join(rootDir, 'dist/bundle/render.d.mts'));

fs.rmSync(tempDir, { recursive: true, force: true });

console.log(`✅ 生成类型声明: ${declarationFiles.length} 个模块，${indexDirs.length} 个目录别名`);
