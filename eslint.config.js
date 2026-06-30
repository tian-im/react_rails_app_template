import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import globals from 'globals'
import eslintConfigPrettier from 'eslint-config-prettier/flat'

export default tseslint.config(
  { ignores: ['app/frontend/entrypoints/application.js', 'app/frontend/**/__stories__/**'] },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['app/frontend/**/*.ts', 'app/frontend/**/*.tsx'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  ...tseslint.configs.strictTypeChecked.map((config) => ({
    ...config,
    files: ['app/frontend/**/*.ts', 'app/frontend/**/*.tsx'],
    ignores: ['app/frontend/**/__stories__/**', 'app/frontend/**/__tests__/**'],
  })),
  {
    files: ['app/frontend/components/ui/**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unnecessary-condition': 'off',
      '@typescript-eslint/no-unnecessary-type-assertion': 'off',
    },
  },
  {
    files: ['app/frontend/**/*.ts', 'app/frontend/**/*.tsx'],
    ignores: ['app/frontend/components/ui/**'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXElement > JSXOpeningElement[name.name='button']",
          message: 'Use <Button> from ~/components/ui/Button instead of raw <button>',
        },
        {
          selector: "JSXElement > JSXOpeningElement[name.name='input']",
          message: 'Use <Input>, <Checkbox>, <Toggle>, <Radio>, <Range>, or <FileInput> from ~/components/ui/',
        },
        {
          selector: "JSXElement > JSXOpeningElement[name.name='select']",
          message: 'Use <Select> from ~/components/ui/Select',
        },
        {
          selector: "JSXElement > JSXOpeningElement[name.name='textarea']",
          message: 'Use <Textarea> from ~/components/ui/Textarea',
        },
        {
          selector: "JSXElement > JSXOpeningElement[name.name='a']",
          message: 'Use <Link> from ~/components/ui/Link for styled links',
        },
        {
          selector: "JSXElement > JSXOpeningElement[name.name='table']",
          message: 'Use <Table> from ~/components/ui/Table',
        },
        {
          selector: "JSXElement > JSXOpeningElement[name.name='fieldset']",
          message: 'Use <Fieldset> from ~/components/ui/Fieldset',
        },
      ],
    },
  },
  eslintConfigPrettier,
)
