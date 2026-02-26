export const FONT_REGULAR = 'Poppins_400Regular';
export const FONT_MEDIUM = 'Poppins_500Medium';
export const FONT_SEMIBOLD = 'Poppins_600SemiBold';
export const FONT_BOLD = 'Poppins_700Bold';

export const HEADER_GRADIENT_START = '#023859';
export const HEADER_GRADIENT_END = '#121E32';
export const PRIMARY_BLUE = '#26658C';
export const SEE_ALL_BLUE = '#4A8BB5';
export const GREEN = '#319F43';
export const RED = '#DD0F00';
export const LIGHT_GREEN = '#DCFCE7';
export const LIGHT_RED = '#FEE2E2';
export const GRAY = '#AAAAAA';
export const LIGHT_BLUE = '#26658C';
export const GRAY_500 = '#AAAAAA';
export const GRAY_600 = '#AAAAAA';

export type EventType = 'opened' | 'closed';

export interface DoorEvent {
  id: string;
  type: EventType;
  title: string;
  time: string;
  date: string;
}

export const EVENT_DATA: DoorEvent[] = [
  {
    id: '1',
    type: 'opened',
    title: 'Door Opened',
    time: '12:00 PM',
    date: 'Today, February 14, 2026',
  },
  {
    id: '2',
    type: 'closed',
    title: 'Door Closed',
    time: 'Just Now',
    date: 'February 14, 2026',
  },
  {
    id: '3',
    type: 'closed',
    title: 'Door Closed',
    time: 'Just Now',
    date: 'February 14, 2026',
  },
];

export type EventFilter = 'all' | 'today' | 'yesterday' | 'week';

export interface EventSection {
  label: string;
  events: DoorEvent[];
}

export const ALL_EVENTS_BY_DATE: EventSection[] = [
  {
    label: 'TODAY',
    events: [
      { id: '1', type: 'closed', title: 'Door Closed', time: 'Just Now', date: 'February 14, 2026' },
      { id: '2', type: 'opened', title: 'Door Opened', time: '12:00 PM', date: 'Today, February 14, 2026' },
      { id: '3', type: 'closed', title: 'Door Closed', time: 'Just Now', date: 'February 14, 2026' },
    ],
  },
  {
    label: 'YESTERDAY',
    events: [
      { id: '4', type: 'opened', title: 'Door Opened', time: '12:00 PM', date: 'Today, February 14, 2026' },
      { id: '5', type: 'opened', title: 'Door Opened', time: '12:00 PM', date: 'Today, February 14, 2026' },
    ],
  },
];

export function getEventById(id: string): DoorEvent | undefined {
  for (const section of ALL_EVENTS_BY_DATE) {
    const found = section.events.find((e) => e.id === id);
    if (found) return found;
  }
  return EVENT_DATA.find((e) => e.id === id);
}

export function formatDate(date: Date) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return `Today is ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}
