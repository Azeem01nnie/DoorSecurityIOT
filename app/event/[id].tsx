import { useLocalSearchParams, router } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';

import { getEventById } from '../../components/Homepage/constants';
import { EventDetailView } from '../../components/EventsPage/EventDetailView';
import { ParallaxEventsHeader } from '../../components/EventsPage/ParallaxEventsHeader';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = id ? getEventById(id) : undefined;

  useEffect(() => {
    if (id && !event) {
      router.back();
    }
  }, [id, event]);

  if (!event) {
    return null;
  }

  return (
    <>
      <StatusBar style="light" />
      <ParallaxEventsHeader>
        <EventDetailView event={event} />
      </ParallaxEventsHeader>
    </>
  );
}
