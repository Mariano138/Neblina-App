import { StyleSheet, Text } from 'react-native';
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function NotFoundScreen() {
  const { t } = useTranslation();
  //This component is shown when the requested route cannot be accessed.
  return (
    <>
      <Text style={styles.title}>{t('notFoundTitle', "This screen doesn't exist.")}</Text>
      <Link href="/" style={styles.linkText}>
        {t('goHome', 'Go to home screen!')}
      </Link>
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  linkText: {
    fontSize: 14,
    color: '#2e78b7',
  },
});
