import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import {
  ALL_EVENTS_BY_DATE,
  type DoorEvent,
  type EventFilter,
  type EventSection,
} from '../../data/mock/events';
import { FONT_BOLD } from '../../constants/tokens';
import { EventFilters } from '../../components/EventsPage/EventFilters';
import { EventsList } from '../../components/EventsPage/EventsList';
import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function filterEventsByDateRange(
  sections: EventSection[],
  startKey: string,
  endKey: string
): EventSection[] {
  const result: EventSection[] = [];
  const allEvents = sections.flatMap((s) => s.events);

  const inRange = (key: string | undefined) =>
    key && key >= startKey && key <= endKey;

  const filtered = allEvents.filter((e) => inRange(e.dateKey));
  if (filtered.length === 0) return result;


  const byDate = new Map<string, DoorEvent[]>();
  for (const e of filtered) {
    const key = e.dateKey ?? '';
    if (!byDate.has(key)) byDate.set(key, []);
    byDate.get(key)!.push(e);
  }
  const sortedKeys = [...byDate.keys()].sort().reverse();

  const labels: Record<string, string> = {};
  const today = toDateKey(new Date());
  const yesterday = toDateKey(new Date(Date.now() - 86400000));
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  for (const k of sortedKeys) {
    if (k === today) labels[k] = 'TODAY';
    else if (k === yesterday) labels[k] = 'YESTERDAY';
    else {
      const [y, m, d] = k.split('-').map(Number);
      labels[k] = `${months[(m ?? 1) - 1]} ${d}, ${y}`;
    }
  }

  for (const key of sortedKeys) {
    result.push({ label: labels[key], events: byDate.get(key)! });
  }
  return result;
}

export default function EventsScreen() {
  const [activeFilter, setActiveFilter] = useState<EventFilter>('all');
  const [customDateRange, setCustomDateRange] = useState<{
    start: Date;
    end: Date;
  } | null>(null);

  const handleDateSelect = useCallback((startDate: Date, endDate?: Date) => {
    setActiveFilter('all');
    const end = endDate ?? startDate;
    setCustomDateRange({ start: startDate, end });
  }, []);

  const getFilteredSections = useCallback(() => {
    if (customDateRange) {
      return filterEventsByDateRange(
        ALL_EVENTS_BY_DATE,
        toDateKey(customDateRange.start),
        toDateKey(customDateRange.end)
      );
    }
    if (activeFilter === 'all') return ALL_EVENTS_BY_DATE;
    if (activeFilter === 'today') return ALL_EVENTS_BY_DATE.filter((s) => s.label === 'TODAY');
    if (activeFilter === 'yesterday') return ALL_EVENTS_BY_DATE.filter((s) => s.label === 'YESTERDAY');
    if (activeFilter === 'week') return ALL_EVENTS_BY_DATE;
    return ALL_EVENTS_BY_DATE;
  }, [activeFilter, customDateRange]);

  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout>
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => router.navigate('/(tabs)')}
            style={styles.backButton}
          >
            <MaterialCommunityIcons name="chevron-left" size={28} color="#26658C" />
          </TouchableOpacity>
          <Text style={styles.eventsTitle}>Events</Text>
          <View style={styles.spacer} />
        </View>
        <EventFilters
          activeFilter={activeFilter}
          onFilterChange={(f) => {
            setCustomDateRange(null);
            setActiveFilter(f);
          }}
          onDateSelect={handleDateSelect}
        />
        <EventsList
          sections={getFilteredSections()}
          gradientButton
          onEventViewPress={(event) => router.push(`/event/${event.id}`)}
        />
      </ParallaxPageLayout>
    </>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventsTitle: {
    flex: 1,
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: '#26658C',
    textAlign: 'center',
  },
  spacer: {
    width: 40,
  },
});
