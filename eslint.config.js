import { createConfigForNuxt } from '@nuxt/eslint-config';
export default createConfigForNuxt({
  // Define your options here
  extends: [
    'eslint:recommended',
    '@nuxt/eslint-config-typescript', // Include TypeScript support if needed
    'plugin:vue/vue3-recommended', // Use the recommended Vue rules
    'prettier', // Use Prettier for code formatting
  ],
  rules: {
    // Define your custom rules here
    '@typescript-eslint/no-invalid-void-type': 'warn',
  },
  overrides: [
    {
      files: ['**/*.vue'],
      rules: {
        // Vue-specific rules can go here
      },
    },
    {
      files: ['**/*.ts', '**/*.tsx'],
      parserOptions: {
        // If you are using TypeScript, set the parser options here
        parser: '@typescript-eslint/parser',
      },
    },
  ],
  ignores: ['node_modules', 'dist', 'public', '.nuxt'], // Directories to ignore
});
