import eslint from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    {
        ignores: [
            'dist/',
            'node_modules',
            'coverage/',
            '*.js',
            '*.d.ts',
            '.env',
            '.env.*',
            'docker-compose.yml',
            'README.md',
            'package.json',
            'pnpm-lock.yaml',
            'tsconfig*.json',
            'jest.config.js',
            'nest-cli.json',
        ],
    },
    eslint.configs.recommended,
    ...tseslint.configs.recommended,
    {
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.jest,
            },
            parserOptions: {
                project: './tsconfig.json',
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },
    {
        rules: {
            // Essential TypeScript rules
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/explicit-module-boundary-types': 'off',
            '@typescript-eslint/no-inferrable-types': 'off',
            '@typescript-eslint/ban-types': 'off',

            // Code quality rules
            'no-console': 'warn',
            'no-debugger': 'warn',
            'prefer-const': 'warn',
            'no-var': 'error',
            'no-unused-expressions': 'warn',
            'no-duplicate-imports': 'warn',

            // Disable formatting rules - let Prettier handle this
            indent: 'off',
            quotes: 'off',
            semi: 'off',
            'comma-dangle': 'off',
            'comma-spacing': 'off',
            'comma-style': 'off',
            'arrow-parens': 'off',
            'bracket-spacing': 'off',
            'object-curly-spacing': 'off',
            'array-bracket-spacing': 'off',
            'space-before-blocks': 'off',
            'keyword-spacing': 'off',
            'space-infix-ops': 'off',
            'space-before-function-paren': 'off',
            'function-paren-newline': 'off',
            'object-property-newline': 'off',
            'array-element-newline': 'off',
            'object-curly-newline': 'off',
            'operator-linebreak': 'off',
            'implicit-arrow-linebreak': 'off',
            'function-call-argument-newline': 'off',
        },
    }
);
