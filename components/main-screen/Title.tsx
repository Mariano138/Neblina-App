import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import Feather from '@expo/vector-icons/Feather';

export default function Title() {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('appName', 'Neblina')}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('settingsTitle', 'Settings')}
        onPress={() => router.push('/settings')}
        style={({ pressed }) => [styles.settingsButton, pressed && styles.settingsButtonPressed]}>
        <Feather name="settings" size={24} color="black" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 25,
    color: '#000000be',
    fontFamily: 'Montserrat_700Bold_Italic',
    textShadowColor: 'rgba(0, 0, 0, 0.20)',
    textShadowOffset: { width: 1, height: 4 },
    textShadowRadius: 5,
  },
  settingsButton: {
    width: 42,
    height: 42,
    borderRadius: 100,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 4px 5px rgba(0, 0, 0, 0.25)',
  },
  settingsButtonPressed: {
    opacity: 0.7,
  },
});
