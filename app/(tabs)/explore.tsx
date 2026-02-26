import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ALL_EVENTS_BY_DATE, FONT_BOLD } from '../../components/Homepage/constants';
import { EventFilters } from '../../components/EventsPage/EventFilters';
import { EventsList } from '../../components/EventsPage/EventsList';
import { ParallaxEventsHeader } from '../../components/EventsPage/ParallaxEventsHeader';
import type { EventFilter } from '../../components/Homepage/constants';

export default function EventsScreen() {
  const [activeFilter, setActiveFilter] = useState<EventFilter>('all');

  const getFilteredSections = () => {
    if (activeFilter === 'all') return ALL_EVENTS_BY_DATE;
    if (activeFilter === 'today') return ALL_EVENTS_BY_DATE.filter((s) => s.label === 'TODAY');
    if (activeFilter === 'yesterday') return ALL_EVENTS_BY_DATE.filter((s) => s.label === 'YESTERDAY');
    if (activeFilter === 'week') return ALL_EVENTS_BY_DATE;
    return ALL_EVENTS_BY_DATE;
  };

  return (
    <>
      <StatusBar style="light" />
      <ParallaxEventsHeader>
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
        <EventFilters activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        <EventsList
          sections={getFilteredSections()}
          gradientButton
          onEventViewPress={(event) => router.push(`/event/${event.id}`)}
        />
      </ParallaxEventsHeader>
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
