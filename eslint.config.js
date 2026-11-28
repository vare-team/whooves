import js from '@eslint/js';
import globals from 'globals';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

// ignore unused exports default
export default [
	js.configs.recommended,
	prettierRecommended,
	{
		languageOptions: {
			ecmaVersion: 2021,
			sourceType: 'module',
			globals: {
				...globals.nodeBuiltin,
				discordClient: 'writable',
			},
		},
		rules: {
			'no-prototype-builtins': 'off',
			'no-console': 'warn',
			'prefer-const': 'error',
			'no-useless-concat': 'error',
			'prefer-template': 'error',
		},
	},
];
