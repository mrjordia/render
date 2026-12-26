import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { rollup } from 'rollup';
import nodeResolve from '@rollup/plugin-node-resolve';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const gpuReference = '/// <reference types="@webgpu/types" />';

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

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

function runNode(args, cwd) {
  const result = spawnSync(process.execPath, args, { cwd, encoding: 'utf8' });
  if (result.status !== 0) {
    throw new Error(`命令失败: node ${args.join(' ')}\n${result.stdout}\n${result.stderr}`);
  }
  return result.stdout;
}

function checkDistArtifacts() {
  assert(fs.existsSync(distDir), '未找到 dist 目录，请先执行 npm run build');
  assert(!fs.existsSync(path.join(distDir, '.types-tmp')), '临时声明目录 dist/.types-tmp 未清理');
  assert(!fs.existsSync(path.join(distDir, 'modules')), '旧的 dist/modules 产物仍然存在');

  const requiredFiles = [
    'dist/esm/index.mjs',
    'dist/cjs/index.cjs',
    'dist/types/esm/index.d.mts',
    'dist/types/cjs/index.d.cts',
    'dist/esm/core.mjs',
    'dist/cjs/core.cjs',
    'dist/types/esm/core.d.mts',
    'dist/types/cjs/core.d.cts',
    'dist/bundle/render.mjs',
    'dist/bundle/render.cjs',
    'dist/bundle/render.global.js',
    'dist/bundle/render.d.mts',
    'dist/bundle/render.d.ts',
  ];
  for (const relativePath of requiredFiles) {
    assert(fs.existsSync(path.join(rootDir, relativePath)), `缺少构建产物: ${relativePath}`);
  }

  assert(walkFiles(distDir, filePath => filePath.endsWith('.wgsl')).length === 0, 'dist 中不应包含 .wgsl 文件');

  const runtimeFiles = [
    ...walkFiles(path.join(distDir, 'esm'), filePath => filePath.endsWith('.mjs')),
    ...walkFiles(path.join(distDir, 'cjs'), filePath => filePath.endsWith('.cjs')),
    path.join(distDir, 'bundle/render.mjs'),
    path.join(distDir, 'bundle/render.cjs'),
    path.join(distDir, 'bundle/render.global.js'),
  ];

  const specifierPatterns = [
    /(?:\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*)['"]([^'"]+)['"]/g,
    /^\s*import\s*['"]([^'"]+)['"]/gm,
    /^\s*export\s*\*\s*from\s*['"]([^'"]+)['"]/gm,
  ];

  for (const filePath of runtimeFiles) {
    const content = fs.readFileSync(filePath, 'utf8');
    for (const pattern of specifierPatterns) {
      for (const match of content.matchAll(pattern)) {
        const specifier = match[1];
        if (specifier.endsWith('.wgsl')) {
          throw new Error(`发现未内联的 WGSL 引用: ${filePath} -> ${specifier}`);
        }
        if (specifier.startsWith('.')) {
          const target = path.resolve(path.dirname(filePath), specifier);
          assert(fs.existsSync(target), `相对模块不存在: ${path.relative(rootDir, filePath)} -> ${specifier}`);
        }
      }
    }
  }

  for (const [dir, ext] of [['dist/types/esm', '.mjs'], ['dist/types/cjs', '.cjs']]) {
    const declarationFiles = walkFiles(path.join(rootDir, dir), filePath => filePath.endsWith('.d.mts') || filePath.endsWith('.d.cts'));
    for (const declarationPath of declarationFiles) {
      const content = fs.readFileSync(declarationPath, 'utf8');
      assert(content.includes(gpuReference), `声明缺少 WebGPU 类型引用: ${path.relative(rootDir, declarationPath)}`);
      for (const pattern of specifierPatterns) {
        for (const match of content.matchAll(pattern)) {
          const specifier = match[1];
          if (!specifier.startsWith('.')) continue;
          assert(specifier.endsWith(ext), `声明相对路径扩展名错误: ${path.relative(rootDir, declarationPath)} -> ${specifier}`);
          const declarationSpecifier = ext === '.mjs'
            ? `${specifier.slice(0, -4)}.d.mts`
            : `${specifier.slice(0, -4)}.d.cts`;
          const target = path.resolve(path.dirname(declarationPath), declarationSpecifier);
          assert(fs.existsSync(target), `声明相对模块不存在: ${path.relative(rootDir, declarationPath)} -> ${specifier}`);
        }
      }
    }
  }

  console.log('✅ dist 产物与声明路径检查通过');
}

function checkPackDryRun() {
  const npmArgs = ['pack', '--dry-run', '--json'];
  let result;
  if (process.env.npm_execpath) {
    result = spawnSync(process.execPath, [process.env.npm_execpath, ...npmArgs], {
      cwd: rootDir,
      encoding: 'utf8',
    });
  } else if (process.platform === 'win32') {
    result = spawnSync('npm.cmd', npmArgs, { cwd: rootDir, encoding: 'utf8', shell: true });
  } else {
    result = spawnSync('npm', npmArgs, { cwd: rootDir, encoding: 'utf8' });
  }

  assert(result.status === 0, `npm pack --dry-run 失败:\n${result.stdout}\n${result.stderr}`);
  const start = result.stdout.indexOf('[');
  assert(start >= 0, `无法解析 npm pack --dry-run 输出:\n${result.stdout}`);
  const [packInfo] = JSON.parse(result.stdout.slice(start));
  const paths = new Set(packInfo.files.map(file => file.path.replace(/^package\//, '')));

  for (const required of [
    'package.json',
    'README.md',
    'LICENSE',
    'dist/esm/index.mjs',
    'dist/cjs/index.cjs',
    'dist/types/esm/index.d.mts',
    'dist/types/cjs/index.d.cts',
    'dist/bundle/render.global.js',
    'src/index.ts',
    'src/shader/common/constants.wgsl',
  ]) {
    assert(paths.has(required), `发布包缺少文件: ${required}`);
  }
  console.log(`✅ npm pack 发布内容检查通过（${paths.size} 个文件）`);
}

function prepareConsumer(tempRoot) {
  const consumerDir = path.join(tempRoot, 'consumer');
  const packageDir = path.join(consumerDir, 'node_modules/@fubojiao/render');
  fs.mkdirSync(packageDir, { recursive: true });
  fs.copyFileSync(path.join(rootDir, 'package.json'), path.join(packageDir, 'package.json'));
  fs.cpSync(distDir, path.join(packageDir, 'dist'), { recursive: true });
  fs.writeFileSync(
    path.join(consumerDir, 'package.json'),
    JSON.stringify({ name: 'render-verify-consumer', private: true, type: 'module' }, null, 2)
  );

  const webgpuTypesDir = path.join(rootDir, 'node_modules/@webgpu/types');
  assert(fs.existsSync(webgpuTypesDir), '缺少 node_modules/@webgpu/types，请先执行 npm install');
  fs.mkdirSync(path.join(consumerDir, 'node_modules/@webgpu'), { recursive: true });
  fs.cpSync(webgpuTypesDir, path.join(consumerDir, 'node_modules/@webgpu/types'), { recursive: true });

  return consumerDir;
}

async function checkRuntimeImports(consumerDir) {
  fs.writeFileSync(path.join(consumerDir, 'runtime-esm.mjs'), `
const root = await import('@fubojiao/render');
const core = await import('@fubojiao/render/modules/core');
const math = await import('@fubojiao/render/modules/math');
const loaders = await import('@fubojiao/render/modules/asset/loaders');
const component = await import('@fubojiao/render/modules/core/component');
const gltf = await import('@fubojiao/render/modules/asset/formats/gltf');
const bundle = await import('@fubojiao/render/bundle');
if (!root.Engine || !core.Engine || !math.Vector3 || !loaders.GltfLoader || !component.Component || !gltf.GltfParser || !bundle.Engine) {
  throw new Error('ESM 导出缺失');
}
const undefinedKeys = Object.keys(bundle).filter(key => bundle[key] === undefined);
if (undefinedKeys.length > 0) {
  throw new Error('ESM bundle 存在 undefined 导出: ' + undefinedKeys.join(', '));
}
const rootKeys = Object.keys(root).sort();
const bundleKeys = Object.keys(bundle).sort();
if (rootKeys.length !== bundleKeys.length || rootKeys.some((key, index) => key !== bundleKeys[index])) {
  throw new Error('ESM bundle 导出列表与根入口不一致');
}
console.log('ESM runtime OK');
`);
  fs.writeFileSync(path.join(consumerDir, 'runtime-cjs.cjs'), `
const root = require('@fubojiao/render');
const core = require('@fubojiao/render/modules/core');
const math = require('@fubojiao/render/modules/math');
const loaders = require('@fubojiao/render/modules/asset/loaders');
const component = require('@fubojiao/render/modules/core/component');
const gltf = require('@fubojiao/render/modules/asset/formats/gltf');
const bundle = require('@fubojiao/render/bundle');
if (!root.Engine || !core.Engine || !math.Vector3 || !loaders.GltfLoader || !component.Component || !gltf.GltfParser || !bundle.Engine) {
  throw new Error('CJS 导出缺失');
}
const undefinedKeys = Object.keys(bundle).filter(key => bundle[key] === undefined);
if (undefinedKeys.length > 0) {
  throw new Error('CJS bundle 存在 undefined 导出: ' + undefinedKeys.join(', '));
}
const rootKeys = Object.keys(root).sort();
const bundleKeys = Object.keys(bundle).sort();
if (rootKeys.length !== bundleKeys.length || rootKeys.some((key, index) => key !== bundleKeys[index])) {
  throw new Error('CJS bundle 导出列表与根入口不一致');
}
console.log('CJS runtime OK');
`);

  runNode([path.join(consumerDir, 'runtime-esm.mjs')], consumerDir);
  runNode([path.join(consumerDir, 'runtime-cjs.cjs')], consumerDir);

  const globalCode = fs.readFileSync(path.join(distDir, 'bundle/render.global.js'), 'utf8');
  const context = { console, TextDecoder, TextEncoder, URL, URLSearchParams };
  vm.createContext(context);
  vm.runInContext(globalCode, context);
  assert(context.render && typeof context.render.Engine === 'function', 'IIFE 全局 bundle 导出异常');
  const globalUndefinedKeys = Object.keys(context.render).filter(key => context.render[key] === undefined);
  assert(
    globalUndefinedKeys.length === 0,
    `IIFE 全局 bundle 存在 undefined 导出: ${globalUndefinedKeys.join(', ')}`
  );
  const esmRoot = await import(pathToFileURL(path.join(distDir, 'esm/index.mjs')).href);
  const expectedKeys = Object.keys(esmRoot).sort();
  const globalKeys = Object.keys(context.render).sort();
  assert(
    globalKeys.length === expectedKeys.length && globalKeys.every((key, index) => key === expectedKeys[index]),
    'IIFE 全局 bundle 导出列表与根入口不一致'
  );
  assert(!/(^|\n)\s*import\s*\(/.test(globalCode), 'IIFE bundle 不应包含动态 import()');
  assert(!/(^|[^\w.])require\s*\(/.test(globalCode), 'IIFE bundle 不应包含 require()');
  console.log('✅ ESM/CJS 子路径导入与 IIFE 全局 bundle 检查通过');
}

function checkTypeScript(consumerDir) {
  fs.writeFileSync(path.join(consumerDir, 'index.ts'), `
import { Engine, Vector3 } from '@fubojiao/render';
import { Component } from '@fubojiao/render/modules/core';
import { Matrix44 } from '@fubojiao/render/modules/math';
import { GltfParser } from '@fubojiao/render/modules/asset/formats/gltf';
import { Engine as BundleEngine } from '@fubojiao/render/bundle';
const engineCtor: typeof Engine = Engine;
const vec = new Vector3();
const componentCtor: typeof Component = Component;
const matrix = new Matrix44();
const parserCtor: typeof GltfParser = GltfParser;
const bundleEngineCtor: typeof BundleEngine = BundleEngine;
console.log(engineCtor, vec, componentCtor, matrix, parserCtor, bundleEngineCtor);
`);
  fs.writeFileSync(path.join(consumerDir, 'index.cts'), `
import { Engine, Vector3 } from '@fubojiao/render';
import { Component } from '@fubojiao/render/modules/core';
import { Matrix44 } from '@fubojiao/render/modules/math';
import { GltfParser } from '@fubojiao/render/modules/asset/formats/gltf';
import { Engine as BundleEngine } from '@fubojiao/render/bundle';
const engineCtor: typeof Engine = Engine;
const vec = new Vector3();
const componentCtor: typeof Component = Component;
const matrix = new Matrix44();
const parserCtor: typeof GltfParser = GltfParser;
const bundleEngineCtor: typeof BundleEngine = BundleEngine;
console.log(engineCtor, vec, componentCtor, matrix, parserCtor, bundleEngineCtor);
`);

  const tscPath = path.join(rootDir, 'node_modules/typescript/bin/tsc');
  assert(fs.existsSync(tscPath), '缺少 TypeScript 编译器');

  const commonArgs = ['--noEmit', '--target', 'es2020', '--strict', '--skipLibCheck', 'false'];
  runNode([tscPath, ...commonArgs, '--module', 'nodenext', '--moduleResolution', 'nodenext', 'index.ts'], consumerDir);
  runNode([tscPath, ...commonArgs, '--module', 'nodenext', '--moduleResolution', 'nodenext', 'index.cts'], consumerDir);
  runNode([tscPath, ...commonArgs, '--module', 'esnext', '--moduleResolution', 'bundler', 'index.ts'], consumerDir);
  console.log('✅ TypeScript 声明检查通过（nodenext ESM/CJS + bundler）');
}

async function checkTreeShaking(consumerDir) {
  fs.writeFileSync(
    path.join(consumerDir, 'tree-math.mjs'),
    "import { Vector3 } from '@fubojiao/render/modules/math';\nconsole.log(Vector3);\n"
  );
  fs.writeFileSync(
    path.join(consumerDir, 'tree-root.mjs'),
    "import { Vector3 } from '@fubojiao/render';\nconsole.log(Vector3);\n"
  );

  const forbiddenModules = [
    '/dist/esm/core/engine.mjs',
    '/dist/esm/shader/shader-library.mjs',
    '/dist/esm/texture/',
    '/dist/esm/core/render/',
  ];

  for (const entryName of ['tree-math.mjs', 'tree-root.mjs']) {
    const bundle = await rollup({
      input: path.join(consumerDir, entryName),
      plugins: [
        nodeResolve({
          extensions: ['.mjs', '.js'],
          exportConditions: ['import', 'default'],
        }),
      ],
      treeshake: { moduleSideEffects: false },
      onwarn(warning, warn) {
        if (warning.code === 'CIRCULAR_DEPENDENCY') return;
        warn(warning);
      },
    });

    try {
      const { output } = await bundle.generate({ format: 'esm' });
      const moduleIds = Object.keys(output[0].modules);
      assert(
        moduleIds.some(id => id.replace(/\\/g, '/').includes('/dist/esm/math/')),
        `${entryName} 未包含 math 模块`
      );
      for (const id of moduleIds) {
        const normalized = id.replace(/\\/g, '/');
        for (const forbidden of forbiddenModules) {
          assert(!normalized.includes(forbidden), `${entryName} 不应包含模块: ${normalized}`);
        }
      }
    } finally {
      await bundle.close();
    }
  }
  console.log('✅ 按需导入与 tree-shaking 检查通过');
}

const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'render-verify-'));

try {
  checkDistArtifacts();
  checkPackDryRun();
  const consumerDir = prepareConsumer(tempRoot);
  await checkRuntimeImports(consumerDir);
  checkTypeScript(consumerDir);
  await checkTreeShaking(consumerDir);
  console.log('🎉 发布包校验全部通过');
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}
