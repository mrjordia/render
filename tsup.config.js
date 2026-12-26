const { defineConfig } = require('tsup');

module.exports = defineConfig({
  entry: { render: 'src/index.ts' },
  format: ['cjs', 'esm', 'iife'],
  globalName: 'render',
  dts: true,
  splitting: false,
  bundle: true,
  outDir: 'dist/bundle',
  clean: true,
  sourcemap: true,
  entryNames: '[name]',
  outExtension({ format }) {
    if (format === 'iife') {
      return { js: '.global.js' };
    }
    return { js: format === 'cjs' ? '.cjs' : '.mjs', dts: '.d.ts' };
  },
  esbuildOptions(options) {
    options.absWorkingDir = process.cwd();
    options.resolveExtensions = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs'];
    options.loader = {
      ...options.loader,
      '.wgsl': 'text'
    };
    // 避免 esbuild 将循环依赖产生的惰性初始化块判定为纯表达式而删除初始化调用。
    options.ignoreAnnotations = true;
    return options;
  }
});