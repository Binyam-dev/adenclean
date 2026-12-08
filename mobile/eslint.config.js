// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // Resolve the "@/..." tsconfig paths. eslint-config-expo's flat config
    // leaves the node resolver in place, which fails these imports on Windows.
    settings: {
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
        },
        typescript: {
          alwaysTryUseTSConfig: true,
          project: './tsconfig.json',
        },
      },
    },
  },
]);
