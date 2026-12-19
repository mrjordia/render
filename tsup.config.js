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
    return options;
  }
});