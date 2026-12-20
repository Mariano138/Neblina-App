import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getStoredLanguage,
  LANGUAGE_PREFERENCE_KEY,
  saveLanguagePreference,
} from '~/utils/languagePreference';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

const mockGetItem = AsyncStorage.getItem as jest.Mock;
const mockSetItem = AsyncStorage.setItem as jest.Mock;

describe('languagePreference', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getStoredLanguage', () => {
    it('returns the stored language when it is supported', async () => {
      mockGetItem.mockResolvedValue('en');

      await expect(getStoredLanguage()).resolves.toBe('en');
      expect(mockGetItem).toHaveBeenCalledWith(LANGUAGE_PREFERENCE_KEY);
    });

    it('returns the stored Spanish language when it is supported', async () => {
      mockGetItem.mockResolvedValue('es');

      await expect(getStoredLanguage()).resolves.toBe('es');
    });

    it('returns null when there is no stored value', async () => {
      mockGetItem.mockResolvedValue(null);

      await expect(getStoredLanguage()).resolves.toBeNull();
    });

    it('returns null when the stored value is not supported', async () => {
      mockGetItem.mockResolvedValue('fr');

      await expect(getStoredLanguage()).resolves.toBeNull();
    });

    it('returns null when reading storage fails', async () => {
      mockGetItem.mockRejectedValue(new Error('storage unavailable'));

      await expect(getStoredLanguage()).resolves.toBeNull();
    });
  });

  describe('saveLanguagePreference', () => {
    it('stores the selected language', async () => {
      mockSetItem.mockResolvedValue(undefined);

      await saveLanguagePreference('es');

      expect(mockSetItem).toHaveBeenCalledWith(LANGUAGE_PREFERENCE_KEY, 'es');
    });
  });
});
