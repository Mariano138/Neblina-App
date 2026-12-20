import AsyncStorage from '@react-native-async-storage/async-storage';

export const LANGUAGE_PREFERENCE_KEY = '@neblina/language';

export const supportedLanguages = ['en', 'es'] as const;

export type AppLanguage = (typeof supportedLanguages)[number];

export function isAppLanguage(value: unknown): value is AppLanguage {
  return typeof value === 'string' && (supportedLanguages as readonly string[]).includes(value);
}

export async function getStoredLanguage(): Promise<AppLanguage | null> {
  try {
    const value = await AsyncStorage.getItem(LANGUAGE_PREFERENCE_KEY);
    if (value === null) {
      return null;
    }
    return isAppLanguage(value) ? value : null;
  } catch {
    return null;
  }
}

export async function saveLanguagePreference(language: AppLanguage): Promise<void> {
  await AsyncStorage.setItem(LANGUAGE_PREFERENCE_KEY, language);
}
