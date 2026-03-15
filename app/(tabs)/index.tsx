import { FirebaseDoorEvent, firebaseEventService } from '@/services';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';
import { DoorStatus } from '../Homepage/DoorStatus';
import { HomeHeader } from '../Homepage/HomeHeader';
import { RecentEvents } from '../Homepage/RecentEvents';

// Convert Firebase event to local event format
interface DoorEvent {
  id: string;
  type: 'opened' | 'closed';
  title: string;
  time: string;
  date: string;
  dateKey?: string;
  timestamp?: number;
}

export default function HomeScreen() {
  const today = new Date();
  const [events, setEvents] = useState<DoorEvent[]>([]);
  const [recentEvents, setRecentEvents] = useState<DoorEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Function to manually refresh data
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    console.log('🔄 Manually refreshing home data...');
    
    try {
      // Get all events from Firebase (not just opened events)
      const firebaseEvents = await firebaseEventService.getAllEvents();
      
      // Convert Firebase events to local format
      const convertedEvents: DoorEvent[] = firebaseEvents.map(event => ({
        id: event.id,
        type: event.type,
        title: event.title,
        time: event.time,
        date: event.date,
        dateKey: event.dateKey,
        timestamp: event.timestamp
      }));

      // Sort by timestamp to get the most recent event first
      const sortedEvents = convertedEvents.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      
      // Get latest 5 events for RecentEvents
      const latest5Events = sortedEvents.slice(0, 5);
      
      // Show the latest event for door status
      const latestEvent = sortedEvents[0];
      if (latestEvent) {
        console.log(`🚪 Latest event from refresh: ${latestEvent.type.toUpperCase()} - ${latestEvent.title}`);
        setEvents([latestEvent]); // Show only the latest event for door status
      } else {
        setEvents([]);
      }
      
      // Set recent events
      if (latest5Events.length > 0) {
        console.log(`📋 Recent events from refresh: ${latest5Events.length} events`);
        setRecentEvents(latest5Events);
      } else {
        setRecentEvents([]);
      }
      
      console.log(`✅ Refresh complete: Latest event displayed, ${latest5Events.length} recent events`);
    } catch (error) {
      console.error('Error refreshing data from Firebase:', error);
      setEvents([]);
      setRecentEvents([]);
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    // GET DATA FROM FIREBASE
    const fetchFirebaseData = async () => {
      try {
        setLoading(true);
        console.log('Getting data from Firebase...');
        
        // Get all events from Firebase (not just opened events)
        const firebaseEvents = await firebaseEventService.getAllEvents();
        
        // Convert Firebase events to local format
        const convertedEvents: DoorEvent[] = firebaseEvents.map(event => ({
          id: event.id,
          type: event.type,
          title: event.title,
          time: event.time,
          date: event.date,
          dateKey: event.dateKey,
          timestamp: event.timestamp
        }));

        // Sort by timestamp to get the most recent event first
        const sortedEvents = convertedEvents.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        
        // Get latest 5 events for RecentEvents
        const latest5Events = sortedEvents.slice(0, 5);
        
        // Show the latest event for door status
        const latestEvent = sortedEvents[0];
        if (latestEvent) {
          console.log(`🚪 Latest event from initial fetch: ${latestEvent.type.toUpperCase()} - ${latestEvent.title}`);
          setEvents([latestEvent]); // Show only the latest event for door status
        } else {
          console.log('ℹ️ No events found in Firebase');
          setEvents([]);
        }
        
        // Set recent events
        if (latest5Events.length > 0) {
          console.log(`📋 Recent events from initial fetch: ${latest5Events.length} events`);
          setRecentEvents(latest5Events);
        } else {
          setRecentEvents([]);
        }
      } catch (error) {
        console.error('❌ Error fetching data from Firebase:', error);
        console.error('   - Error message:', (error as Error).message);
        // Set empty events on error - no mock data fallback
        setEvents([]);
        setRecentEvents([]);
      } finally {
        setLoading(false);
      }
    };

    // Initial data fetch
    fetchFirebaseData();

    // Subscribe to real-time updates from Firebase
    const unsubscribe = firebaseEventService.subscribeToEvents((firebaseEvents: FirebaseDoorEvent[]) => {
      console.log('Real-time update from Firebase:', firebaseEvents.length, 'events');
      
      // Convert Firebase events to local format
      const convertedEvents: DoorEvent[] = firebaseEvents.map(event => ({
        id: event.id,
        type: event.type,
        title: event.title,
        time: event.time,
        date: event.date,
        dateKey: event.dateKey,
        timestamp: event.timestamp
      }));

      // Sort by timestamp to get the most recent event first
      const sortedEvents = convertedEvents.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      
      // Display the latest 5 events for RecentEvents component
      const latest5Events = sortedEvents.slice(0, 5);
      
      // For door status, still use only the latest event
      const latestEvent = sortedEvents[0];
      if (latestEvent) {
        console.log(`🚪 Latest event: ${latestEvent.type.toUpperCase()} - ${latestEvent.title}`);
        setEvents([latestEvent]); // Keep only latest for door status
      } else {
        setEvents([]);
      }
      
      // Update RecentEvents with 5 latest events
      if (latest5Events.length > 0) {
        console.log(`📋 Recent events: ${latest5Events.length} events`);
        latest5Events.forEach((event, index) => {
          console.log(`   ${index + 1}. ${event.type.toUpperCase()} - ${event.title} at ${event.time}`);
        });
        setRecentEvents(latest5Events);
      } else {
        setRecentEvents([]);
      }
    });

    // Cleanup subscription on unmount
    return () => {
      firebaseEventService.unsubscribeEvents();
    };
  }, []);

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
          headerContent={<HomeHeader date={today} />}
          headerHeight={120}
          gradientPaddingBottom={45}
          contentPaddingTop={32}
          contentPaddingHorizontal={30}
          contentMinHeight={500}
        >
          <DoorStatus />
          <RecentEvents events={recentEvents} loading={loading} />
        </ParallaxPageLayout>
      </ScrollView>
    </>
  );
}
