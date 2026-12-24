import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from 'expo-router';

import equal from 'fast-deep-equal';

import { Note } from '~/types/note';
import { useLongPressStore } from '~/store/useLongPressStore';
import { format } from 'date-fns';
import { parseStoredDate } from '~/utils/dateUtils';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import useItemAnimation from '~/animations/useItemAnimation';

const Item = ({ item }: { item: Note }) => {
  const router = useRouter(); //Util para navegar a la nota segun id.

  const handleLongPress = useLongPressStore.getState().handleLongPress; //Llamo mi funcion sin suscribirme al store.
  const isSelected = useLongPressStore((state) => state.selectedNotes.includes(item.id));
  const formattedDate = format(parseStoredDate(item.updatedDate), 'dd MMM');

  const { animatedItemStyle, onPressInNote, onPressOutNote } = useItemAnimation();
  const hasTitle = Boolean(item.title);
  const hasContent = Boolean(item.content);
  const hasBoth = hasTitle && hasContent;

  return (
    <Animated.View
      style={[
        animatedItemStyle,
        styles.container,
        {
          backgroundColor: isSelected ? '#ffffffa6' : item.color,
          borderWidth: isSelected ? 3 : 1,
          borderColor: isSelected ? '#cc4444ff' : '#999999',

          transitionProperty: ['backgroundColor', 'borderWidth', 'borderColor', 'transform'],
          transitionDuration: 300,
        },
      ]}>
      <Pressable
        style={styles.containerPressable}
        onPressIn={onPressInNote}
        onPressOut={onPressOutNote}
        onPress={() => {
          const { visible, toggleSelection } = useLongPressStore.getState(); //Lo escribo dentro de la funcion para evitar multiples renders.
          if (visible) {
            toggleSelection(item.id);
          } else {
            router.push({ pathname: '/note/[id]', params: { id: String(item.id) } });
          }
        }}
        onLongPress={() => handleLongPress(item.id)}>
        {item.pinned ? (
          <Animated.View style={styles.pinned} entering={FadeIn} exiting={FadeOut}>
            <AntDesign name="pushpin" size={20} color="#4F4F4F" />
          </Animated.View>
        ) : null}
        <View style={styles.contentContainer}>
          {hasTitle ? (
            <Text style={[styles.title, hasContent && styles.titleWithContent]}>{item.title}</Text>
          ) : null}
          {hasContent ? (
            <Text style={styles.content} numberOfLines={10} ellipsizeMode="tail">
              {item.content}
            </Text>
          ) : null}

          <Text style={[styles.date, hasBoth ? styles.dateSpaced : styles.dateCompact]}>
            {formattedDate}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 22,
    marginHorizontal: 5,
    marginBottom: 10,
    boxShadow: `
    8px 8px 3px rgba(0, 0, 0, 0.16),
    inset 2px 2px 2px rgba(0, 0, 0, 0.12)
    `,
  },
  containerPressable: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Montserrat_700Bold',
    color: '#2F2F2F',
    lineHeight: 20,
  },
  titleWithContent: {
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    fontFamily: 'Montserrat_300Light',
    lineHeight: 20,
    color: '#6A6A6A',
  },
  date: {
    fontSize: 13,
    fontFamily: 'Montserrat_300Light',
    color: '#7A7A7A',
  },
  dateSpaced: {
    marginTop: 'auto',
    paddingTop: 14,
  },
  dateCompact: {
    marginTop: 10,
  },
  pinned: {
    position: 'absolute',
    right: 14,
    top: 14,
    zIndex: 1,
  },
});

//Estoy usando react.memo y fast deep equal para comparar props y evitar multiples renders, esto es importante.
export default React.memo(Item, (prevProps, nextProps) => {
  return equal(prevProps.item, nextProps.item);
});
