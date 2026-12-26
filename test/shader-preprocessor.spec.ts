/// <reference types="node" />
/**
 * ShaderPreprocessor 回归测试。
 *
 * 运行：`npx ts-node --files custom-lib/render/__tests__/shader-preprocessor.spec.ts`
 * 覆盖：`#ifdef` / `#ifndef` / `#else` 条件分支、条件 include / 条件占位符只处理激活分支、
 * 占位符注入多行内容的条件处理、既有条件指令告警行为，以及顶点/片元拼接时的共享 chunk 去重。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

// ts-node 运行时不经过 webpack 的 .wgsl raw loader，需要先安装最小 require hook
const requireExtensions = require.extensions as unknown as Record<
    string,
    (module: { exports: unknown }, filename: string) => void
>;
requireExtensions['.wgsl'] = (module, filename) => {
    module.exports = readFileSync(filename, 'utf8');
};

const { ShaderManager } = require('../shader/shader-manager') as typeof import('../shader/shader-manager');
const { ShaderPreprocessor } = require('../shader/shader-preprocessor') as typeof import('../shader/shader-preprocessor');
const { ShaderPublic } = require('../shader/shader-public') as typeof import('../shader/shader-public');
type ShaderPublicInstance = InstanceType<typeof ShaderPublic>;

ShaderManager.initialize();

interface ProcessResult {
    output: string;
    warnings: string[];
}

const defaultShaderPublic = new ShaderPublic();

function processShader(
    source: string,
    defines: readonly string[],
    shaderPublic: ShaderPublicInstance = defaultShaderPublic
): ProcessResult {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    try {
        return {
            output: ShaderPreprocessor.process(source, new Set(defines), shaderPublic),
            warnings,
        };
    } finally {
        console.warn = originalWarn;
    }
}

function createBasicShaderPublic(): ShaderPublicInstance {
    const pub = new ShaderPublic();
    const entries: Array<[string, string | number]> = [
        ['positionLocation', 0],
        ['uvLocation', 1],
        ['vertexColorLocation', 4],
        ['jointsLocation', 6],
        ['weightsLocation', 7],
        ['instanceMatrix0', 8],
        ['instanceMatrix1', 9],
        ['instanceMatrix2', 10],
        ['instanceMatrix3', 11],
        ['instanceColor', 12],
        ['bindingMaterialUbo', 0],
        ['bindingMaterialSampler', 1],
        ['bindingMaterialTextureAlbedo', 2],
        ['materialExtensionWgsl', ''],
    ];
    for (const [key, value] of entries) pub.set(key, value);
    return pub;
}

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('未激活分支的 include 不会抢占后续激活分支的同名 include', () => {
    const result = processShader([
        '#ifdef INACTIVE_BRANCH',
        '#include "common/binding/camera"',
        '#endif',
        '#include "common/binding/camera"',
        'fn main() {}',
    ].join('\n'), []);

    assert.ok(result.output.includes('struct CameraMatrix'));
    assert.ok(result.output.includes('fn main() {}'));
    assert.equal(result.warnings.length, 0);
});

test('#ifndef 在未定义时激活，已定义时走 #else 分支', () => {
    const source = [
        '#ifndef FEATURE',
        'const MODE: i32 = 1;',
        '#else',
        'const MODE: i32 = 2;',
        '#endif',
        'fn main() {}',
    ].join('\n');

    const withoutFeature = processShader(source, []);
    assert.ok(withoutFeature.output.includes('const MODE: i32 = 1;'));
    assert.ok(!withoutFeature.output.includes('const MODE: i32 = 2;'));
    assert.equal(withoutFeature.warnings.length, 0);

    const withFeature = processShader(source, ['FEATURE']);
    assert.ok(!withFeature.output.includes('const MODE: i32 = 1;'));
    assert.ok(withFeature.output.includes('const MODE: i32 = 2;'));
    assert.equal(withFeature.warnings.length, 0);
});

test('#ifndef 嵌套 #ifdef/#else 时条件栈状态正确', () => {
    const source = [
        '#ifndef A',
        '#ifdef B',
        'const VALUE: i32 = 1;',
        '#else',
        'const VALUE: i32 = 2;',
        '#endif',
        '#else',
        'const VALUE: i32 = 3;',
        '#endif',
    ].join('\n');

    const cases: Array<[string[], number]> = [
        [[], 2],
        [['B'], 1],
        [['A'], 3],
        [['A', 'B'], 3],
    ];
    for (const [defines, expected] of cases) {
        const result = processShader(source, defines);
        assert.ok(result.output.includes(`const VALUE: i32 = ${expected};`));
        assert.equal(result.warnings.length, 0);
    }
});

test('#ifndef 激活时 include 正常展开，未激活不抢占后续激活 include', () => {
    const source = [
        '#ifndef NO_CAMERA',
        '#include "common/binding/camera"',
        '#endif',
        '#include "common/binding/camera"',
        'fn main() {}',
    ].join('\n');

    const active = processShader(source, []);
    assert.equal((active.output.match(/struct CameraMatrix/g) || []).length, 1);
    assert.equal(active.warnings.length, 0);

    const fallback = processShader(source, ['NO_CAMERA']);
    assert.equal((fallback.output.match(/struct CameraMatrix/g) || []).length, 1);
    assert.equal(fallback.warnings.length, 0);
});

test('激活分支优先 include 后，重复 include 只展开一次', () => {
    const result = processShader([
        '#ifdef A',
        '#include "common/binding/camera"',
        '#endif',
        '#include "common/binding/camera"',
        'fn main() {}',
    ].join('\n'), ['A']);

    assert.equal((result.output.match(/struct CameraMatrix/g) || []).length, 1);
    assert.equal(result.warnings.length, 0);
});

test('未激活分支中的占位符不替换也不告警', () => {
    const result = processShader([
        '#ifdef OFF',
        'const X: i32 = #{missingInactivePlaceholder};',
        '#endif',
        'fn main() {}',
    ].join('\n'), []);

    assert.equal(result.warnings.length, 0);
    assert.ok(!result.output.includes('missingInactivePlaceholder'));
});

test('激活分支中的缺失占位符保持告警并按 0 替换', () => {
    const result = processShader(
        'const X: i32 = #{missingActivePlaceholder};',
        []
    );

    assert.equal(result.warnings.length, 1);
    assert.ok(result.warnings[0].includes('未找到占位符映射'));
    assert.ok(result.output.includes('const X: i32 = 0;'));
});

test('占位符注入的多行源码继续参与条件指令处理', () => {
    const prelude = [
        '#ifdef INNER',
        'const VALUE: i32 = 1;',
        '#else',
        'const VALUE: i32 = 2;',
        '#endif',
    ].join('\n');
    const pub = new ShaderPublic(['prelude', prelude] as [string, string]);
    const source = '#{prelude}\nfn main() {}';

    const withInner = processShader(source, ['INNER'], pub);
    assert.ok(withInner.output.includes('const VALUE: i32 = 1;'));
    assert.ok(!withInner.output.includes('const VALUE: i32 = 2;'));
    assert.equal(withInner.warnings.length, 0);

    const withoutInner = processShader(source, [], pub);
    assert.ok(withoutInner.output.includes('const VALUE: i32 = 2;'));
    assert.ok(!withoutInner.output.includes('const VALUE: i32 = 1;'));
    assert.equal(withoutInner.warnings.length, 0);

    const inactive = processShader('#ifdef OFF\n#{prelude}\n#endif\nfn main() {}', ['INNER'], pub);
    assert.ok(!inactive.output.includes('const VALUE: i32 ='));
    assert.equal(inactive.warnings.length, 0);
});

test('占位符展开结果不递归替换占位符，保持既有注入语义', () => {
    const pub = new ShaderPublic(
        ['outer', 'const V: i32 = #{inner};'] as [string, string],
        ['inner', 7] as [string, number]
    );

    const result = processShader('#{outer}\nfn main() {}', [], pub);
    assert.ok(result.output.includes('const V: i32 = #{inner};'));
    assert.equal(result.warnings.length, 0);
});

test('既有条件指令告警行为保持不变', () => {
    const extraElse = processShader('#else\nfn main() {}', []);
    assert.ok(extraElse.warnings.some(w => w.includes('多余 #else')));

    const extraEndif = processShader('#endif\nfn main() {}', []);
    assert.ok(extraEndif.warnings.some(w => w.includes('多余 #endif')));

    const unclosed = processShader('#ifdef A\nfn main() {}', ['A']);
    assert.ok(unclosed.warnings.some(w => w.includes('没有匹配#endif')));
});

test('ShaderManager 拼接顶点与片元时共享 chunk 只声明一次', () => {
    const pub = createBasicShaderPublic();
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    let output = '';
    try {
        output = ShaderManager.get(['basic/vertex', 'basic/fragment'], ['OUTPUT_HDR'], pub);
    } finally {
        console.warn = originalWarn;
    }

    assert.equal(warnings.length, 0);
    assert.equal((output.match(/struct VertexOutMeshBasic/g) || []).length, 1);
});

let failed = 0;
for (const [name, run] of tests) {
    try {
        run();
        console.log(`  ok - ${name}`);
    } catch (error) {
        failed++;
        console.error(`  FAIL - ${name}`);
        console.error(error);
    }
}

if (failed > 0) {
    console.error(`shader-preprocessor: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`shader-preprocessor: ${tests.length} tests passed`);
