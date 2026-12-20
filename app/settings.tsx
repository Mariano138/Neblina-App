import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';
import { useTranslation } from 'react-i18next';
import i18next, { changeLanguage } from 'i18next';
import { saveLanguagePreference, type AppLanguage } from '~/utils/languagePreference';

const languageOptions: { code: AppLanguage; labelKey: string; fallback: string }[] = [
  { code: 'en', labelKey: 'languageEnglish', fallback: 'English' },
  { code: 'es', labelKey: 'languageSpanish', fallback: 'Español' },
];

export default function Settings() {
  const { t } = useTranslation();
  const router = useRouter();
  const currentLanguage = i18next.language === 'es' ? 'es' : 'en';

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/');
  };

  const handleLanguageChange = async (language: AppLanguage) => {
    if (language === currentLanguage) {
      return;
    }
    await saveLanguagePreference(language);
    await changeLanguage(language);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('goBack', 'Go back')}
          onPress={handleBack}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}>
          <Feather name="arrow-left" size={24} color="black" />
        </Pressable>
        <Text style={styles.title}>{t('settingsTitle', 'Settings')}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>{t('languageLabel', 'Language')}</Text>
        <View style={styles.optionsCard}>
          {languageOptions.map((option, index) => {
            const selected = currentLanguage === option.code;
            return (
              <Pressable
                key={option.code}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => void handleLanguageChange(option.code)}
                style={({ pressed }) => [
                  styles.optionRow,
                  index < languageOptions.length - 1 && styles.optionDivider,
                  selected && styles.optionRowSelected,
                  pressed && styles.optionRowPressed,
                ]}>
                <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>
                  {t(option.labelKey, option.fallback)}
                </Text>
                {selected ? <Feather name="check" size={20} color="#6B7A6F" /> : null}
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4F1',
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 24,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    opacity: 0.7,
  },
  title: {
    fontSize: 24,
    color: '#000000be',
    fontFamily: 'Montserrat_700Bold',
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#666666',
    fontFamily: 'Montserrat_700Bold',
    marginLeft: 4,
  },
  optionsCard: {
    backgroundColor: '#EFEAE6',
    borderRadius: 16,
    overflow: 'hidden',
  },
  optionRow: {
    minHeight: 56,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#DDD6D1',
  },
  optionRowSelected: {
    backgroundColor: '#E3EAE4',
  },
  optionRowPressed: {
    opacity: 0.8,
  },
  optionLabel: {
    fontSize: 16,
    color: '#333333',
    fontFamily: 'Montserrat_300Light',
  },
  optionLabelSelected: {
    fontFamily: 'Montserrat_700Bold',
    color: '#3F4A43',
  },
});
