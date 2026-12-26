import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite(),
      stylistic.configs.customize({
        indent: 2,
        quotes: 'single',
        semi: false,
        jsx: true,
        braceStyle: '1tbs',
      }),
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      'eqeqeq': 'error',
      'no-console': 'off',
      // React Compiler 规则：fetchBlogs 是 await 之后才 setState，这里是误报，降成 warn
      'react-hooks/set-state-in-effect': 'warn',
      // 不把 {a} {b} 拆成多行
      '@stylistic/jsx-one-expression-per-line': 'off',
    },
  },
  {
    files: ['**/*.test.{js,jsx}', 'testSetup.js'],
    languageOptions: {
      globals: globals.vitest,
    },
  },
])
