import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'workshield-bd (1)/**/*']
  },
  firebaseRulesPlugin.configs['flat/recommended']
];
