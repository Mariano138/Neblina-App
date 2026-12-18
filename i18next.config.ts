import { defineConfig } from 'i18next-cli';

export default defineConfig({
  locales: ['en', 'es'],
  extract: {
    input: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}', 'hooks/**/*.{ts,tsx}'],
    output: 'locales/{{language}}/{{namespace}}.json',
    defaultNS: 'translation',
    useTranslationNames: ['useTranslation', 'useT'],
    functions: ['t', '*.t'],
    transComponents: ['Trans'],
    ignoredAttributes: ['style', 'className', 'key', 'href', 'to', 'name', 'id', 'testID'],
  },
});
