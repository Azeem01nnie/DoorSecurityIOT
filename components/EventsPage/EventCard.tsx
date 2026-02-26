import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import type { DoorEvent } from '../Homepage/constants';
import {
  FONT_BOLD,
  FONT_REGULAR,
  GRAY,
  GREEN,
  PRIMARY_BLUE,
  RED,
} from '../Homepage/constants';

const SmallDoorClosed = require('../../assets/images/SmallDoorClosed.svg');
const SmallDoorOpen = require('../../assets/images/SmallDoorOpen.svg');

interface EventCardProps {
  event: DoorEvent;
  onViewPress?: () => void;
  gradientButton?: boolean;
}

export function EventCard({ event, onViewPress, gradientButton }: EventCardProps) {
  const isOpened = event.type === 'opened';
  const DoorSrc = isOpened ? SmallDoorOpen : SmallDoorClosed;

  const DoorIcon = (
    <Image source={DoorSrc} style={styles.doorIcon} contentFit="contain" />
  );

  const ViewButton = gradientButton ? (
    <TouchableOpacity onPress={onViewPress} activeOpacity={0.8} style={styles.viewButtonWrap}>
      <LinearGradient
        colors={['#26658C', '#011C40']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.viewButton}
      >
        <MaterialCommunityIcons name="eye" size={20} color="white" />
      </LinearGradient>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity style={[styles.viewButton, styles.viewButtonSolid]} onPress={onViewPress}>
      <MaterialCommunityIcons name="eye" size={20} color="white" />
    </TouchableOpacity>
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
      {ViewButton}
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
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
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
    fontSize: 11,
    fontFamily: FONT_REGULAR,
    color: GRAY,
    marginTop: 2,
  },
  eventDate: {
    fontSize: 12,
    fontFamily: FONT_REGULAR,
    color: GRAY,
  },
  viewButtonWrap: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  viewButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewButtonSolid: {
    backgroundColor: PRIMARY_BLUE,
  },
});
