import { StatusBar } from 'expo-status-bar';

import { EVENT_DATA } from '../../data/mock/events';
import { DoorStatus } from '../../components/Homepage/DoorStatus';
import { HomeHeader } from '../../components/Homepage/HomeHeader';
import { RecentEvents } from '../../components/Homepage/RecentEvents';
import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';

export default function HomeScreen() {
  const today = new Date();

  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout
        headerContent={<HomeHeader date={today} />}
        headerHeight={120}
        gradientPaddingBottom={45}
        contentPaddingTop={32}
        contentPaddingHorizontal={30}
        contentMinHeight={500}
      >
        <DoorStatus />
        <RecentEvents events={EVENT_DATA} />
      </ParallaxPageLayout>
    </>
  );
}
