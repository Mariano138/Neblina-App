import { getLocales } from 'expo-localization';
import * as i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from './locales/en/translation.json';
import esTranslation from './locales/es/translation.json';

const deviceLanguage = getLocales()[0]?.languageCode;
const supportedLanguages = ['en', 'es'] as const;
const language =
  deviceLanguage &&
  supportedLanguages.includes(deviceLanguage as (typeof supportedLanguages)[number])
    ? deviceLanguage
    : 'en';

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslation },
    es: { translation: esTranslation },
  },
  lng: language,
  fallbackLng: 'en',
  defaultNS: 'translation',
  interpolation: {
    escapeValue: false,
  },
  returnEmptyString: false,
});

export default i18n;
