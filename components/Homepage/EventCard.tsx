import { Image } from 'expo-image';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FONT_BOLD, FONT_REGULAR, GRAY, GREEN, RED, PRIMARY_BLUE } from './constants';
import type { DoorEvent } from './constants';

const SmallDoorClosed = require('../../assets/images/SmallDoorClosed.svg');
const SmallDoorOpen = require('../../assets/images/SmallDoorOpen.svg');

interface EventCardProps {
  event: DoorEvent;
  onViewPress?: () => void;
}

export function EventCard({ event, onViewPress }: EventCardProps) {
  const isOpened = event.type === 'opened';
  const DoorSrc = isOpened ? SmallDoorOpen : SmallDoorClosed;

  const DoorIcon = (
    <Image source={DoorSrc} style={styles.doorIcon} contentFit="contain" />
  );

  return (
    <View style={styles.eventCard}>
      {DoorIcon}
      <View style={styles.eventContent}>
        <Text
          style={[
            styles.eventTitle,
            isOpened ? styles.eventTitleRed : styles.eventTitleGreen,
          ]}
        >
          {event.title}
        </Text>
        <Text style={styles.eventTime}>{event.time}</Text>
        <Text style={styles.eventDate}>{event.date}</Text>
      </View>
      <TouchableOpacity style={styles.viewButton} onPress={onViewPress}>
        <MaterialCommunityIcons name="eye" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  doorIcon: {
    width: 44,
    height: 44,
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontFamily: FONT_BOLD,
  },
  eventTitleRed: {
    color: RED,
  },
  eventTitleGreen: {
    color: GREEN,
  },
  eventTime: {
    fontSize: 13,
    fontFamily: FONT_REGULAR,
    color: GRAY,
    marginTop: 2,
  },
  eventDate: {
    fontSize: 13,
    fontFamily: FONT_REGULAR,
    color: GRAY,
  },
  viewButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: PRIMARY_BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
