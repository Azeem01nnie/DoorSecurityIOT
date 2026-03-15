import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import {
    FONT_BOLD,
    FONT_REGULAR,
    GRAY,
    GREEN,
    PRIMARY_BLUE,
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

interface EventCardProps {
  event: DoorEvent;
  onViewPress?: () => void;
  gradientButton?: boolean;
}

export function EventCard({ event, onViewPress, gradientButton }: EventCardProps) {
  const isOpened = event.type === 'opened';
  const isClosed = event.type === 'closed';
  const DoorSrc = isOpened ? SmallDoorOpen : SmallDoorClosed;

  // Handle base64 image if available, otherwise use default door icon
  const DoorIcon = event.image_base64 ? (
    <Image 
      source={{ uri: `data:image/jpeg;base64,${event.image_base64}` }} 
      style={styles.doorIcon} 
      contentFit="cover"
    />
  ) : (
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
        
        {/* Visual indicator for closed events */}
        {isClosed && (
          <View style={styles.closedBadge}>
            <Text style={styles.closedBadgeText}>🔒 SECURED</Text>
          </View>
        )}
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
    gap: 16,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    width: '100%',
    minHeight: 100,
  },
  doorIcon: {
    width: 50,
    height: 50,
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
  },
  eventDate: {
    fontSize: 11,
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
  closedBadge: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: GREEN,
    alignSelf: 'flex-start',
  },
  closedBadgeText: {
    fontSize: 10,
    fontFamily: FONT_BOLD,
    color: GREEN,
    letterSpacing: 0.5,
  },
});
