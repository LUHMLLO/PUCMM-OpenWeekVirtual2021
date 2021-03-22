module.exports = {
  root: true,
  env: {
    node: true
  },
  extends: [
    'plugin:vue/recommended',
    'eslint:recommended',
    'prettier/vue',
    'plugin:prettier/recommended'
  ],
  parserOptions: {
    parser: 'babel-eslint'
  },
  plugins: ['prettier'],
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'error',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'error',
    'vue/component-name-in-template-casing': ['error', 'PascalCase']
  }
}
