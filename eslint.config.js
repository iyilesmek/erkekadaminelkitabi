import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'

/**
 * ESLint yapılandırması (flat config).
 *
 * Amaç: üretime çıkmadan önce tanımsız değişken, kullanılmayan import,
 * eksik hook bağımlılığı ve yanlış JSX gibi hataları yakalamak.
 */
export default [
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      '.legacy-build/**',
      '.wrangler/**',
      'public/**',
      'pages-src/**',
      'ATIK/**',
      'KAYNAK DOSYALARI/**',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        __EA_ASSET_BASE__: 'readonly',
        __EA_APP_VERSION__: 'readonly',
        __EA_APP_VERSION_CODE__: 'readonly',
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: 'detect' },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
    },
    rules: {
      ...react.configs.flat.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      // Yeni JSX dönüşümü kullanılıyor; React importu zorunlu değil.
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      // Kaçırılan yazım hatalarını değil, gerçek hataları yakala.
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-undef': 'error',
      'no-empty': ['warn', { allowEmptyCatch: true }],
      eqeqeq: ['warn', 'smart'],
      'no-var': 'warn',
      'prefer-const': 'warn',
    },
  },
  {
    // Betikler Node ortamında çalışır.
    files: ['scripts/**/*.mjs', '*.config.js', 'eslint.config.js'],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
]
