import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';
import { FONT_BOLD } from '../../constants/tokens';
import { FirebaseDoorEvent, firebaseEventService } from '../../services';
import { EventFilters } from '../EventsPage/EventFilters';
import { EventsList } from '../EventsPage/EventsList';

type EventType = 'opened' | 'closed';
type EventFilter = 'all' | 'today' | 'yesterday' | 'week';

interface DoorEvent {
  id: string;
  type: EventType;
  title: string;
  time: string;
  date: string;
  dateKey?: string;
}

interface EventSection {
  label: string;
  events: DoorEvent[];
}

const ALL_EVENTS_BY_DATE: EventSection[] = [
  {
    label: 'TODAY',
    events: [
      { id: '1', 
        type: 'closed', 
        title: 'Door Closed', 
        time: 'Just Now', 
        date: 'February 14, 2026', 
        dateKey: '2026-02-14' 
      },
      { id: '2', 
        type: 'opened', 
        title: 'Door Opened', 
        time: '5 minutes ago', 
        date: 'Today, February 14, 2026', 
        dateKey: '2026-02-14' 
      },
      { id: '3', 
        type: 'closed', 
        title: 'Door Closed', 
        time: '12:00 PM', 
        date: 'February 14, 2026', 
        dateKey: '2026-02-14' 
      },
      { id: '4', 
        type: 'opened', 
        title: 'Door Opened', 
        time: '11:45 AM', 
        date: 'February 14, 2026', 
        dateKey: '2026-02-14' 
      },
      { id: '5', 
        type: 'closed', 
        title: 'Door Closed', 
        time: '10:30 AM', 
        date: 'February 14, 2026', 
        dateKey: '2026-02-14' 
      },
    ],
  },
  {
    label: 'YESTERDAY',
    events: [
      { id: '6', 
        type: 'closed', 
        title: 'Door Closed', 
        time: '9:15 PM', 
        date: 'February 13, 2026', 
        dateKey: '2026-02-13' 
      },
      { id: '7', 
        type: 'opened', 
        title: 'Door Opened', 
        time: '8:30 PM', 
        date: 'February 13, 2026', 
        dateKey: '2026-02-13' 
      },
      { id: '8', 
        type: 'closed', 
        title: 'Door Closed', 
        time: '6:00 PM', 
        date: 'February 13, 2026', 
        dateKey: '2026-02-13' 
      },
      { id: '9', 
        type: 'opened', 
        title: 'Door Opened', 
        time: '2:15 PM', 
        date: 'February 13, 2026', 
        dateKey: '2026-02-13' 
      },
    ],
  },
];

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
  const [refreshing, setRefreshing] = useState(false);
  const [firebaseEvents, setFirebaseEvents] = useState<DoorEvent[]>([]);
  const [loading, setLoading] = useState(true);

  // Function to convert Firebase events to local format
  const convertFirebaseEvents = (events: FirebaseDoorEvent[]): DoorEvent[] => {
    return events.map(event => ({
      id: event.id,
      type: event.type,
      title: event.title,
      time: event.time,
      date: event.date,
      dateKey: event.dateKey
    }));
  };

  // Function to group events by date
  const groupEventsByDate = (events: DoorEvent[]): EventSection[] => {
    const eventsByDate = new Map<string, DoorEvent[]>();
    
    events.forEach(event => {
      const dateKey = event.dateKey || toDateKey(new Date());
      if (!eventsByDate.has(dateKey)) {
        eventsByDate.set(dateKey, []);
      }
      eventsByDate.get(dateKey)!.push(event);
    });

    const today = toDateKey(new Date());
    const yesterday = toDateKey(new Date(Date.now() - 86400000));
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ];

    const sections: EventSection[] = [];
    const sortedKeys = [...eventsByDate.keys()].sort().reverse();

    sortedKeys.forEach(key => {
      let label = '';
      if (key === today) {
        label = 'TODAY';
      } else if (key === yesterday) {
        label = 'YESTERDAY';
      } else {
        const [y, m, d] = key.split('-').map(Number);
        label = `${months[(m ?? 1) - 1]} ${d}, ${y}`;
      }
      
      sections.push({
        label,
        events: eventsByDate.get(key)!
      });
    });

    return sections;
  };

  // Fetch Firebase events
  const fetchFirebaseEvents = useCallback(async () => {
    try {
      setLoading(true);
      console.log('📡 Fetching events for Events tab...');
      const events = await firebaseEventService.getAllEvents();
      const convertedEvents = convertFirebaseEvents(events);
      setFirebaseEvents(convertedEvents);
      console.log(`✅ Loaded ${convertedEvents.length} events for Events tab`);
    } catch (error) {
      console.error('❌ Error fetching events for Events tab:', error);
      setFirebaseEvents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Function to manually refresh data
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    console.log('🔄 Manually refreshing events data...');
    
    try {
      await fetchFirebaseEvents();
      console.log('✅ Refresh complete: Events data updated');
    } catch (error) {
      console.error('❌ Error refreshing events:', error);
    } finally {
      setRefreshing(false);
    }
  }, [fetchFirebaseEvents]);

  // Initial data fetch
  useEffect(() => {
    fetchFirebaseEvents();
  }, [fetchFirebaseEvents]);

  // Subscribe to real-time updates
  useEffect(() => {
    const unsubscribe = firebaseEventService.subscribeToEvents((events: FirebaseDoorEvent[]) => {
      console.log('📡 Real-time events update in Events tab');
      const convertedEvents = convertFirebaseEvents(events);
      setFirebaseEvents(convertedEvents);
    });

    return () => {
      firebaseEventService.unsubscribeEvents();
    };
  }, []);

  const handleDateSelect = useCallback((startDate: Date, endDate?: Date) => {
    setActiveFilter('all');
    const end = endDate ?? startDate;
    setCustomDateRange({ start: startDate, end });
  }, []);

  const getFilteredSections = useCallback(() => {
    const allSections = groupEventsByDate(firebaseEvents);
    
    if (customDateRange) {
      return filterEventsByDateRange(
        allSections,
        toDateKey(customDateRange.start),
        toDateKey(customDateRange.end)
      );
    }
    if (activeFilter === 'all') return allSections;
    if (activeFilter === 'today') return allSections.filter((s) => s.label === 'TODAY');
    if (activeFilter === 'yesterday') return allSections.filter((s) => s.label === 'YESTERDAY');
    if (activeFilter === 'week') return allSections;
    return allSections;
  }, [activeFilter, customDateRange, firebaseEvents]);

  return (
    <>
      <StatusBar style="light" />
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#fff"
            colors={["#fff"]}
          />
        }
        style={{ flex: 1 }}
      >
        <ParallaxPageLayout
          headerContent={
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
          }
          headerHeight={120}
          gradientPaddingBottom={45}
          contentPaddingTop={32}
          contentPaddingHorizontal={30}
          contentMinHeight={500}
        >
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
      </ScrollView>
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
