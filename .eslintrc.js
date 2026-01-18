// .eslintrc.js

module.exports = {
    root: true,
    env: {
        node: true,
        browser: true,
    },
    extends: [
        'plugin:vue/vue3-essential', // Можно использовать 'plugin:vue/vue3-strongly-recommended' для более строгих правил
        'eslint:recommended',
    ],
    parser: 'vue-eslint-parser',
    parserOptions: {
        parser: '@babel/eslint-parser',
        ecmaVersion: 2020,
        sourceType: 'module',
    },
    globals: {
        defineProps: 'readonly',
        defineEmits: 'readonly',
    },
    plugins: ['vue'],
    rules: {
    },
};
