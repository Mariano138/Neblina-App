import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import { FlashList } from '@shopify/flash-list';
import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { desc } from 'drizzle-orm';

import { notesTable } from '~/db/schema';
import { Note } from '~/types/note';
import Drizzle from '~/utils/Drizzle';

import Item from './items/Item';

export default function NotesList() {
  //llamo a mi db usando mi hook para que use drizzle y luego uso livequery para ver mi db en tiempo real.
  const db = Drizzle();
  const { data } = useLiveQuery(
    db.select().from(notesTable).orderBy(desc(notesTable.pinned), desc(notesTable.id))
  );

  //Funcion para que renderiza mis notas usando useCallback para evitar re renders, esto es importante.
  const renderItem = useCallback(({ item }: { item: Note }) => <Item item={item} />, []);

  return (
    <View style={styles.container}>
      <FlashList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        masonry
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 6,
    paddingBottom: 120,
  },
});
