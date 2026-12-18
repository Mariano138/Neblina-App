import { Dispatch, SetStateAction } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import useDatePicker from '~/hooks/useDatePicker';
import useHandleButtons from '~/hooks/useHandleButtons';
import { Note } from '~/types/note';

import Entypo from '@expo/vector-icons/Entypo';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';

type DatePickerProps = {
  item?: Note;
  datePicker: ReturnType<typeof useDatePicker>;
  onSelect: Dispatch<SetStateAction<Date | undefined>>;
};

export default function ReminderDate({ datePicker, item, onSelect }: DatePickerProps) {
  const { t } = useTranslation();
  const { formatedDate, setShowDate, showDate } = datePicker;
  const { deleteReminder } = useHandleButtons();
  return (
    <View style={styles.container}>
      {(item?.reminderDate != null || showDate !== false) && (
        <Animated.View
          layout={LinearTransition}
          entering={FadeIn}
          exiting={FadeOut}
          style={styles.containerAnimated}>
          <Text style={styles.title}>
            {t('reminderLabel', 'Reminder: {{formatedDate}}', { formatedDate })}
          </Text>

          <Pressable
            style={styles.deleteButton}
            onPress={() => deleteReminder(item?.id, onSelect, setShowDate)}>
            <Entypo name="cross" size={24} color="black" />
          </Pressable>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerAnimated: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontFamily: 'Montserrat_100Thin',
  },
  deleteButton: {
    backgroundColor: '#FFC4C4',
    marginLeft: 10,
    borderRadius: 100,
  },
});
