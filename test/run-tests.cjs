/**
 * 渲染库测试入口（无框架，ts-node + node:assert）。
 *
 * 自动发现 `__tests__` 下的 `*.spec.ts`，逐个在独立进程中运行，避免模块状态/全局 mock 互相污染。
 * 所有引擎测试脚本统一放在本目录（`custom-lib/render/__tests__`）。
 */
const { spawnSync } = require('node:child_process');
const { readdirSync } = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '../../..');
const tsNodeBin = path.join(repoRoot, 'node_modules', 'ts-node', 'dist', 'bin.js');
const customLibDir = path.join(repoRoot, 'custom-lib');

function collectSpecs(dir) {
    const result = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            result.push(...collectSpecs(fullPath));
        } else if (entry.isFile() && entry.name.endsWith('.spec.ts')) {
            result.push(fullPath);
        }
    }
    return result;
}

const specs = collectSpecs(__dirname).sort();
if (specs.length === 0) {
    console.error('[test:render] 未找到 __tests__ 下的 *.spec.ts');
    process.exit(1);
}

const compilerOptions = JSON.stringify({
    module: 'commonjs',
    moduleResolution: 'node',
    // 与 webpack 的 @babel/preset-typescript 保持一致的赋值语义；
    // target >= ES2022 时默认 define 语义会把仅声明字段覆盖为 undefined。
    useDefineForClassFields: false,
});

const env = {
    ...process.env,
    TS_NODE_TRANSPILE_ONLY: 'true',
    TS_NODE_COMPILER_OPTIONS: compilerOptions,
    NODE_PATH: process.env.NODE_PATH
        ? `${customLibDir}${path.delimiter}${process.env.NODE_PATH}`
        : customLibDir,
};

let failed = 0;
for (const file of specs) {
    const relative = path.relative(repoRoot, file);
    console.log(`\n[test:render] ${relative}`);
    const result = spawnSync(
        process.execPath,
        [tsNodeBin, '--files', file],
        { cwd: repoRoot, env, stdio: 'inherit' }
    );
    if (result.error) {
        failed++;
        console.error(`[test:render] 启动失败: ${relative}`, result.error);
    } else if (result.status !== 0) {
        failed++;
        console.error(`[test:render] FAILED (exit ${result.status}): ${relative}`);
    }
}

if (failed > 0) {
    console.error(`\n[test:render] ${failed}/${specs.length} 个测试文件失败`);
    process.exit(1);
}

console.log(`\n[test:render] ${specs.length} 个测试文件全部通过`);
