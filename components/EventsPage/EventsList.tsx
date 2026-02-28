import { StyleSheet, Text, View } from 'react-native';

import type { DoorEvent, EventSection } from '../../data/mock/events';
import { FONT_SEMIBOLD, GRAY_500 } from '../../constants/tokens';
import { EventCard } from './EventCard';

interface EventsListProps {
  sections: EventSection[];
  onEventViewPress?: (event: DoorEvent) => void;
  gradientButton?: boolean;
}

export function EventsList({
  sections,
  onEventViewPress,
  gradientButton = true,
}: EventsListProps) {
  return (
    <View style={styles.container}>
      {sections.map((section) => (
        <View key={section.label} style={styles.section}>
          <Text style={styles.sectionLabel}>{section.label}</Text>
          <View style={styles.eventList}>
            {section.events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onViewPress={() => onEventViewPress?.(event)}
                gradientButton={gradientButton}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 24,
  },
  section: {
    gap: 12,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: FONT_SEMIBOLD,
    color: GRAY_500,
    letterSpacing: 1,
  },
  eventList: {
    gap: 12,
  },
});
