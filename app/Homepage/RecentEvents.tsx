import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { FONT_BOLD, FONT_SEMIBOLD, GRAY_500, PRIMARY_BLUE } from '../../constants/tokens';
import { EventCard } from '../EventsPage/EventCard';

// Type moved directly to this file with base64 image support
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

interface RecentEventsProps {
  events: DoorEvent[];
  dateLabel?: string;
  loading?: boolean;
}

// Helper function to format timestamp to readable date/time
function formatEventDate(timestamp?: number): { time: string; date: string } {
  if (!timestamp) {
    return { time: 'Just Now', date: 'Today' };
  }

  const eventDate = new Date(timestamp);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - eventDate.getTime()) / (1000 * 60));

  if (diffInMinutes < 1) {
    return { time: 'Just Now', date: 'Today' };
  } else if (diffInMinutes < 60) {
    return { time: `${diffInMinutes} minutes ago`, date: 'Today' };
  } else if (diffInMinutes < 1440) { // Less than 24 hours
    const hours = Math.floor(diffInMinutes / 60);
    return { time: `${hours} hour${hours > 1 ? 's' : ''} ago`, date: 'Today' };
  } else {
    // Format for older events
    const options: Intl.DateTimeFormatOptions = { 
      month: 'short', 
      day: 'numeric', 
      year: eventDate.getFullYear() !== now.getFullYear() ? 'numeric' : undefined 
    };
    return { 
      time: eventDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
      date: eventDate.toLocaleDateString('en-US', options)
    };
  }
}

export function RecentEvents({
  events,
  dateLabel = 'TODAY',
  loading = false,
}: RecentEventsProps) {
  return (
    <View style={styles.eventsSection}>
      <View style={styles.eventsHeader}>
        <Text style={styles.eventsTitle}>Recent Events</Text>
      </View>
      <Text style={styles.todayLabel}>{dateLabel}</Text>
      <View style={styles.eventList}>
        {loading ? (
          <Text style={styles.loadingText}>Loading events...</Text>
        ) : events.length === 0 ? (
          <Text style={styles.emptyText}>No events found</Text>
        ) : (
          events.map((event) => {
            // Format date/time from timestamp if available
            const { time: formattedTime, date: formattedDate } = formatEventDate(event.timestamp);
            
            // Create enhanced event object with formatted date/time
            const enhancedEvent = {
              ...event,
              time: formattedTime,
              date: formattedDate,
            };

            return (
              <EventCard
                key={event.id}
                event={enhancedEvent}
                onViewPress={() => router.push(`/event/${event.id}`)}
                gradientButton
              />
            );
          })
        )}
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
  loadingText: {
    fontSize: 16,
    fontFamily: FONT_SEMIBOLD,
    color: GRAY_500,
    textAlign: 'center',
    paddingVertical: 20,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: FONT_SEMIBOLD,
    color: GRAY_500,
    textAlign: 'center',
    paddingVertical: 20,
  },
});
