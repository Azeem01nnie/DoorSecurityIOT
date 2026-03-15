import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';
import { firebaseEventService } from '../../services';
import { EventDetailView } from '../EventsPage/EventDetailView';

// Types matching Firebase data structure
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

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [event, setEvent] = useState<DoorEvent | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEventFromFirebase = async () => {
      if (!id) {
        router.back();
        return;
      }

      try {
        console.log(`📡 Fetching event ${id} from Firebase...`);
        const allEvents = await firebaseEventService.getAllEvents();
        
        // Find the specific event by ID
        const foundEvent = allEvents.find(e => e.id === id);
        
        if (foundEvent) {
          console.log(`✅ Found event: ${foundEvent.type.toUpperCase()} - ${foundEvent.title}`);
          setEvent(foundEvent);
        } else {
          console.log(`❌ Event ${id} not found in Firebase`);
          router.back();
        }
      } catch (error) {
        console.error('❌ Error fetching event from Firebase:', error);
        router.back();
      } finally {
        setLoading(false);
      }
    };

    fetchEventFromFirebase();
  }, [id]);

  if (loading || !event) {
    return null;
  }

  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout>
        <EventDetailView event={event} />
      </ParallaxPageLayout>
    </>
  );
}
