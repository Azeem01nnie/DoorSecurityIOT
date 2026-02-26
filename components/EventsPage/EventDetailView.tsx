import { Image } from 'expo-image';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import {
  FONT_BOLD,
  FONT_REGULAR,
  GRAY,
  GREEN,
  RED,
} from '../Homepage/constants';
import type { DoorEvent } from '../Homepage/constants';

const SmallDoorClosed = require('../../assets/images/SmallDoorClosed.svg');
const SmallDoorOpen = require('../../assets/images/SmallDoorOpen.svg');

const DEFAULT_EVENT_IMAGE = 'https://i.pravatar.cc/400?u=event';

interface EventDetailViewProps {
  event: DoorEvent;
}

export function EventDetailView({ event }: EventDetailViewProps) {
  const isOpened = event.type === 'opened';
  const DoorSrc = isOpened ? SmallDoorOpen : SmallDoorClosed;

  return (
    <>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialCommunityIcons name="chevron-left" size={28} color="#26658C" />
        </TouchableOpacity>
        <Text style={styles.title}>View</Text>
        <View style={styles.spacer} />
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={DEFAULT_EVENT_IMAGE}
          style={styles.eventImage}
          contentFit="cover"
        />
      </View>

      <View style={styles.detailsCard}>
        <Image source={DoorSrc} style={styles.doorIcon} contentFit="contain" />
        <View style={styles.detailsContent}>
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
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: '#26658C',
    textAlign: 'center',
  },
  spacer: {
    width: 40,
  },
  imageContainer: {
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  eventImage: {
    width: '100%',
    aspectRatio: 1,
  },
  detailsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 16,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  doorIcon: {
    width: 56,
    height: 56,
  },
  detailsContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontFamily: FONT_BOLD,
  },
  eventTitleRed: {
    color: RED,
  },
  eventTitleGreen: {
    color: GREEN,
  },
  eventTime: {
    fontSize: 14,
    fontFamily: FONT_REGULAR,
    color: GRAY,
    marginTop: 4,
  },
  eventDate: {
    fontSize: 14,
    fontFamily: FONT_REGULAR,
    color: GRAY,
    marginTop: 2,
  },
});
