import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import {
  FONT_BOLD,
  FONT_REGULAR,
  GRAY,
  GREEN,
  RED,
} from '../../constants/tokens';

// Type moved directly to this file
interface DoorEvent {
  id: string;
  type: 'opened' | 'closed';
  title: string;
  time: string;
  date: string;
  dateKey?: string;
  image_base64?: string;
  timestamp?: number;
}

const SmallDoorClosed = require('../../assets/images/SmallDoorClosed.svg');
const SmallDoorOpen = require('../../assets/images/SmallDoorOpen.svg');

const DEFAULT_EVENT_IMAGE = 'https://i.pravatar.cc/400?u=event';

interface EventDetailViewProps {
  event: DoorEvent;
}

export function EventDetailView({ event }: EventDetailViewProps) {
  const isOpened = event.type === 'opened';
  const isClosed = event.type === 'closed';
  const DoorSrc = isOpened ? SmallDoorOpen : SmallDoorClosed;

  // Debug logging for event status
  console.log('🔍 EventDetailView rendering:');
  console.log(`   - Event ID: ${event.id}`);
  console.log(`   - Event type: ${event.type}`);
  console.log(`   - Event title: ${event.title}`);
  console.log(`   - Is opened: ${isOpened}`);
  console.log(`   - Is closed: ${isClosed}`);
  console.log(`   - Should show CLOSED: ${isClosed ? 'YES' : 'NO'}`);
  console.log(`   - Door source: ${isClosed ? 'SmallDoorClosed' : 'SmallDoorOpen'}`);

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
        {event.image_base64 ? (
          <Image
            source={{ uri: `data:image/jpeg;base64,${event.image_base64}` }}
            style={styles.eventImage}
            contentFit="cover"
          />
        ) : (
          <Image
            source={DEFAULT_EVENT_IMAGE}
            style={styles.eventImage}
            contentFit="cover"
          />
        )}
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
          
          {/* Visual indicator for closed events */}
          {isClosed && (
            <View style={styles.closedIndicator}>
              <Text style={styles.closedIndicatorText}>🔒 DOOR SECURED</Text>
            </View>
          )}
          
          {/* Debug info - show status clearly */}
          <View style={styles.debugContainer}>
            <Text style={[
              styles.debugText,
              isClosed ? styles.debugGreen : styles.debugRed
            ]}>
              STATUS: {event.type.toUpperCase()}
            </Text>
          </View>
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
    padding: 10,
    borderRadius: 16,
    gap: 16,    backgroundColor: 'white',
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
  },
  eventDate: {
    fontSize: 14,
    fontFamily: FONT_REGULAR,
    color: GRAY,
  },
  debugContainer: {
    marginTop: 8,
    padding: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  debugText: {
    fontSize: 12,
    fontFamily: FONT_BOLD,
  },
  debugGreen: {
    color: GREEN,
  },
  debugRed: {
    color: RED,
  },
  closedIndicator: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: GREEN,
    alignItems: 'center',
  },
  closedIndicatorText: {
    fontSize: 14,
    fontFamily: FONT_BOLD,
    color: GREEN,
    letterSpacing: 1,
  },
});
