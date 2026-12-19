import { defineConfig } from 'rollup';
import esbuild from 'rollup-plugin-esbuild';
import nodeResolve from '@rollup/plugin-node-resolve';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(rootDir, 'src');

function collectSourceFiles(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', '__tests__', 'test'].includes(entry.name)) {
        files.push(...collectSourceFiles(fullPath));
      }
    } else if (entry.isFile() && /\.tsx?$/.test(entry.name) && !entry.name.endsWith('.d.ts')) {
      files.push(fullPath);
    }
  }
  return files;
}

function wgslInline() {
  const wgslImportPattern = /import\s+([A-Za-z_$][\w$]*)\s+from\s+['"]([^'"]+\.wgsl)['"]\s*;?/g;

  return {
    name: 'wgsl-inline',
    transform: {
      order: 'pre',
      handler(code, id) {
        if (!/\.tsx?$/.test(id) || !code.includes('.wgsl')) return null;

        let changed = false;
        const transformed = code.replace(wgslImportPattern, (_match, localName, specifier) => {
          const wgslPath = path.resolve(path.dirname(id), specifier);
          const content = fs.readFileSync(wgslPath, 'utf8');
          changed = true;
          return `const ${localName} = ${JSON.stringify(content)};`;
        });

        if (!changed) return null;
        if (wgslImportPattern.test(transformed)) {
          throw new Error(`Unsupported WGSL import syntax in ${id}`);
        }
        return { code: transformed, map: null };
      },
    },
  };
}

function collectIndexDirs(dir) {
  const dirs = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (['node_modules', '__tests__', 'test'].includes(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);
    if (fs.existsSync(path.join(fullPath, 'index.ts')) || fs.existsSync(path.join(fullPath, 'index.tsx'))) {
      dirs.push(path.relative(srcDir, fullPath).replace(/\\/g, '/'));
    }
    dirs.push(...collectIndexDirs(fullPath));
  }
  return dirs;
}

function directoryIndexAliases(indexDirs) {
  return {
    name: 'directory-index-aliases',
    writeBundle(outputOptions) {
      const outDir = outputOptions.dir;
      const isEsm = outputOptions.format === 'es' || outputOptions.format === 'esm';
      const runtimeExt = isEsm ? '.mjs' : '.cjs';

      for (const relDir of indexDirs) {
        const aliasPath = path.join(outDir, `${relDir}${runtimeExt}`);
        if (fs.existsSync(aliasPath)) {
          throw new Error(`目录别名与已有模块冲突: ${aliasPath}`);
        }

        let target = path.posix.relative(path.posix.dirname(relDir), `${relDir}/index${runtimeExt}`);
        if (!target.startsWith('.')) target = `./${target}`;

        const code = isEsm
          ? `export * from ${JSON.stringify(target)};\n`
          : `module.exports = require(${JSON.stringify(target)});\n`;

        fs.mkdirSync(path.dirname(aliasPath), { recursive: true });
        fs.writeFileSync(aliasPath, code, 'utf8');
      }
      console.log(`📄 生成目录别名 ${indexDirs.length} 个 (${outputOptions.format})`);
    },
  };
}

const sourceFiles = collectSourceFiles(srcDir);
const indexDirs = collectIndexDirs(srcDir);

const createPlugins = () => [
  wgslInline(),
  nodeResolve({
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.json'],
    mainFields: ['module', 'main'],
  }),
  esbuild({
    tsconfig: path.resolve(rootDir, 'tsconfig.json'),
    target: 'es2020',
    sourceMap: true,
  }),
  directoryIndexAliases(indexDirs),
];

console.log(`📂 src 目录: ${srcDir}`);
console.log(`📄 待构建文件数: ${sourceFiles.length}`);

export default defineConfig([
  {
    input: sourceFiles,
    output: {
      dir: path.resolve(rootDir, 'dist/esm'),
      format: 'esm',
      preserveModules: true,
      preserveModulesRoot: srcDir,
      entryFileNames: '[name].mjs',
      chunkFileNames: '[name]-[hash].mjs',
      sourcemap: true,
    },
    plugins: createPlugins(),
  },
  {
    input: sourceFiles,
    output: {
      dir: path.resolve(rootDir, 'dist/cjs'),
      format: 'cjs',
      preserveModules: true,
      preserveModulesRoot: srcDir,
      entryFileNames: '[name].cjs',
      chunkFileNames: '[name]-[hash].cjs',
      exports: 'named',
      sourcemap: true,
    },
    plugins: createPlugins(),
  },
]);
