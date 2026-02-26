import { Href, Link } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import type { DoorEvent } from './constants';
import { FONT_BOLD, FONT_MEDIUM, FONT_SEMIBOLD, GRAY_500, LIGHT_BLUE, PRIMARY_BLUE } from './constants';
import { EventCard } from './EventCard';

interface RecentEventsProps {
  events: DoorEvent[];
  seeAllHref?: Href;
  dateLabel?: string;
}

export function RecentEvents({
  events,
  seeAllHref = '/modal' as Href,
  dateLabel = 'TODAY',
}: RecentEventsProps) {
  return (
    <View style={styles.eventsSection}>
      <View style={styles.eventsHeader}>
        <Text style={styles.eventsTitle}>Recent Events</Text>
        <Link href={seeAllHref as Href} asChild>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </Link>
      </View>
      <Text style={styles.todayLabel}>{dateLabel}</Text>
      <View style={styles.eventList}>
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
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
    fontSize: 18,
    fontFamily: FONT_BOLD,
    color: PRIMARY_BLUE,
  },
  seeAll: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: LIGHT_BLUE,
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
