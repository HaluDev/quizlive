import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  // Bỏ qua thư mục build
  { ignores: ['dist', 'node_modules'] },

  // Quy tắc khuyến nghị của JS và TypeScript
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Cấu hình riêng cho code server
  {
    files: ['**/*.ts'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: globals.node,
    },
    rules: {
      // Cho phép biến không dùng nếu tên bắt đầu bằng _ (vd: _req, _next trong Express)
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },

  // Luôn đặt cuối cùng để tắt các quy tắc xung đột với Prettier
  prettier,
);