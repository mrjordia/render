/**
 * 测试用 TypeScript / WGSL 运行时钩子。
 *
 * 直接复用项目已有的 typescript 依赖转译源码，不依赖 ts-node；
 * `.wgsl` 文件按 UTF-8 文本导出，模拟构建时的 raw loader。
 */
const fs = require('node:fs');
const ts = require('typescript');

const compilerOptions = {
    module: ts.ModuleKind.CommonJS,
    moduleResolution: ts.ModuleResolutionKind.Node10,
    target: ts.ScriptTarget.ES2020,
    esModuleInterop: true,
    isolatedModules: true,
    // 与 tsconfig 保持一致，避免 ES2022+ 的 define 语义覆盖仅声明字段。
    useDefineForClassFields: false,
    sourceMap: false,
};

require.extensions['.ts'] = function registerTypeScript(module, filename) {
    const source = fs.readFileSync(filename, 'utf8');
    const { outputText } = ts.transpileModule(source, {
        compilerOptions,
        fileName: filename,
        reportDiagnostics: false,
    });
    module._compile(outputText, filename);
};

require.extensions['.wgsl'] = function registerWgsl(module, filename) {
    module.exports = fs.readFileSync(filename, 'utf8');
};
