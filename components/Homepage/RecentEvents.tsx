import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { FONT_BOLD, FONT_SEMIBOLD, GRAY_500, PRIMARY_BLUE } from '../../constants/tokens';
import type { DoorEvent } from '../../data/mock/events';
import { EventCard } from '../EventsPage/EventCard';

interface RecentEventsProps {
  events: DoorEvent[];
  dateLabel?: string;
}

export function RecentEvents({
  events,
  dateLabel = 'TODAY',
}: RecentEventsProps) {
  return (
    <View style={styles.eventsSection}>
      <View style={styles.eventsHeader}>
        <Text style={styles.eventsTitle}>Recent Events</Text>
      </View>
      <Text style={styles.todayLabel}>{dateLabel}</Text>
      <View style={styles.eventList}>
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onViewPress={() => router.push(`/event/${event.id}`)}
            gradientButton
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  eventsSection: {
    marginTop: 8,
  },
  eventsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventsTitle: {
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: PRIMARY_BLUE,
  },
  todayLabel: {
    fontSize: 12,
    fontFamily: FONT_SEMIBOLD,
    color: GRAY_500,
    letterSpacing: 1,
    marginBottom: 12,
  },
  eventList: {
    gap: 12,
  },
});
