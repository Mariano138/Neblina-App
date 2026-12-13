import { StyleSheet, Text } from 'react-native';
import { Link } from 'expo-router';

export default function NotFoundScreen() {
  //This component is shown when the requested route cannot be accessed.
  return (
    <>
      <Text style={styles.title}>{"This screen doesn't exist."}</Text>
      <Link href="/" style={styles.linkText}>
        Go to home screen!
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
