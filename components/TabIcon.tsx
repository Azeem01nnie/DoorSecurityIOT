import { Image } from 'expo-image';


const HomeIconActive = require('../assets/images/homeicon_active.svg');
const HomeIconInactive = require('../assets/images/homeicon_inactive.svg');
const BellIconActive = require('../assets/images/bellicon_active.svg');
const BellIconInactive = require('../assets/images/bellicon_inactive.svg');
const SettingsIconActive = require('../assets/images/settingsicon_active.svg');
const SettingsIconInactive = require('../assets/images/settingsicon_inactive.svg');

type TabName = 'home' | 'events' | 'Bell' | 'settings';

interface TabIconProps {
  name: TabName;
  focused: boolean;
  size?: number;
}

export function TabIcon({ name, focused, size = 22 }: TabIconProps) {
  let source;
  switch (name) {
    case 'home':
      source = focused ? HomeIconActive : HomeIconInactive;
      break;
    case 'events':
      source = focused ? BellIconActive : BellIconInactive;
      break;
    case 'Bell':
      source = focused ? BellIconActive : BellIconInactive;
      break;
    case 'settings':
      source = focused ? SettingsIconActive : SettingsIconInactive;
      break;
    default:
      return null;
  }

  return (
    <Image
      source={source}
      style={{ width: size, height: size }}
      contentFit="contain"
    />
  );
}
