import '~/i18n';
import { Suspense, useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

import { Stack } from 'expo-router';
import * as SQLite from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import migrations from '~/drizzle/migrations';

//Fonts
import {
  Montserrat_100Thin,
  Montserrat_300Light,
  Montserrat_700Bold,
  Montserrat_700Bold_Italic,
  useFonts,
} from '@expo-google-fonts/montserrat';
import { useTranslation } from 'react-i18next';
import i18next, { changeLanguage } from 'i18next';
import { getStoredLanguage } from '~/utils/languagePreference';

export const unstable_settings = {
  anchor: 'index',
};

//Create the database and wrap it with Drizzle
const expo = SQLite.openDatabaseSync('notes.db');
const db = drizzle(expo);

export default function RootLayout() {
  const { t } = useTranslation();
  const { success, error } = useMigrations(db, migrations);
  const [languageReady, setLanguageReady] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat_100Thin,
    Montserrat_300Light,
    Montserrat_700Bold,
    Montserrat_700Bold_Italic,
  });

  useEffect(() => {
    let active = true;

    const loadLanguage = async () => {
      try {
        const storedLanguage = await getStoredLanguage();
        if (!active) {
          return;
        }
        if (storedLanguage && storedLanguage !== i18next.language) {
          await changeLanguage(storedLanguage);
        }
      } finally {
        if (active) {
          setLanguageReady(true);
        }
      }
    };

    void loadLanguage();

    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <View>
        <Text>
          {t('migrationErrorMessage', 'Migration error: {{message}}', {
            message: error.message,
          })}
        </Text>
      </View>
    );
  }

  if (!success) {
    return (
      <View>
        <Text>{t('migrationIsInProgress', 'Migration is in progress...')}</Text>
      </View>
    );
  }

  if (!fontsLoaded || !languageReady) {
    return null;
  }

  return (
    <Suspense fallback={<ActivityIndicator />}>
      <SQLite.SQLiteProvider
        databaseName="notes.db"
        options={{ enableChangeListener: true }}
        useSuspense>
        <Stack screenOptions={{ headerShown: false }} />
      </SQLite.SQLiteProvider>
    </Suspense>
  );
}
