import { useLocalSearchParams } from 'expo-router';

import { useLiveQuery } from 'drizzle-orm/expo-sqlite';
import { notesTable } from '~/db/schema';
import Drizzle from '~/utils/Drizzle';

import ItemId from '~/components/notes/items/ItemId';
import NotFoundScreen from '~/components/not-found/NotFoundScreen';

export default function NoteById() {
  const { id } = useLocalSearchParams<{ id: string }>();

  //Get the live data from the database with Drizzle.
  const db = Drizzle();
  const { data } = useLiveQuery(db.select().from(notesTable));

  const parsed = Number(id);
  const noteId = Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  const item = data.find((n) => n.id === noteId);

  if (noteId === null || !item) return <NotFoundScreen />;

  return <ItemId item={item} />;
}
