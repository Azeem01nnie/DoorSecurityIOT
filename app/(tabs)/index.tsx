import { StatusBar } from 'expo-status-bar';

import { EVENT_DATA } from '../../components/Homepage/constants';
import { DoorStatus } from '../../components/Homepage/DoorStatus';
import { ParallaxHomeHeader } from '../../components/Homepage/ParallaxHomeHeader';
import { RecentEvents } from '../../components/Homepage/RecentEvents';

export default function HomeScreen() {
  const today = new Date();

  return (
    <>
      <StatusBar style="light" />
      <ParallaxHomeHeader date={today}>
        <DoorStatus />
        <RecentEvents events={EVENT_DATA} />
      </ParallaxHomeHeader>
    </>
  );
}
