import { StyleSheet, Text, View } from 'react-native';

import { FONT_SEMIBOLD, GRAY_500 } from '../../constants/tokens';
import { EventCard } from './EventCard';

// Types moved directly to this file
interface DoorEvent {
  id: string;
  type: 'opened' | 'closed';
  title: string;
  time: string;
  date: string;
  dateKey?: string;
}

interface EventSection {
  label: string;
  events: DoorEvent[];
}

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
  
  // Debug logging for event types
  console.log('📋 EventsList rendering:');
  sections.forEach((section, sectionIndex) => {
    console.log(`   Section ${sectionIndex + 1}: ${section.label}`);
    console.log(`   - Events count: ${section.events.length}`);
    section.events.forEach((event, eventIndex) => {
      console.log(`     ${eventIndex + 1}. ${event.type.toUpperCase()} - ${event.title}`);
      console.log(`       ID: ${event.id}`);
      console.log(`       Time: ${event.time}`);
    });
  });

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
