/**
 * 渲染库测试入口（无框架，node:assert）。
 *
 * 自动发现 `test` 目录下的 `*.spec.ts`，逐个在独立进程中运行，避免模块状态/全局 mock 互相污染。
 */
const { spawnSync } = require('node:child_process');
const { readdirSync } = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..');
const registerTsPath = path.join(__dirname, 'register-ts.cjs');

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
    console.error('[test:render] 未找到 test 目录下的 *.spec.ts');
    process.exit(1);
}

let failed = 0;
for (const file of specs) {
    const relative = path.relative(repoRoot, file);
    console.log(`\n[test:render] ${relative}`);
    const result = spawnSync(
        process.execPath,
        ['--require', registerTsPath, file],
        { cwd: repoRoot, env: process.env, stdio: 'inherit' }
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
