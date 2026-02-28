export type EventType = 'opened' | 'closed';

export interface DoorEvent {
  id: string;
  type: EventType;
  title: string;
  time: string;
  date: string;
  /** YYYY-MM-DD for date filtering */
  dateKey?: string;
}

export type EventFilter = 'all' | 'today' | 'yesterday' | 'week';

export interface EventSection {
  label: string;
  events: DoorEvent[];
}

export const EVENT_DATA: DoorEvent[] = [
  {
    id: '1',
    type: 'opened',
    title: 'Door Opened',
    time: '12:00 PM',
    date: 'Today, February 14, 2026',
    dateKey: '2026-02-14',
  },
  {
    id: '2',
    type: 'closed',
    title: 'Door Closed',
    time: 'Just Now',
    date: 'February 14, 2026',
    dateKey: '2026-02-14',
  },
  {
    id: '3',
    type: 'closed',
    title: 'Door Closed',
    time: 'Just Now',
    date: 'February 14, 2026',
    dateKey: '2026-02-14',
  },
];

export const ALL_EVENTS_BY_DATE: EventSection[] = [
  {
    label: 'TODAY',
    events: [
      { id: '1', type: 'closed', title: 'Door Closed', time: 'Just Now', date: 'February 14, 2026', dateKey: '2026-02-14' },
      { id: '2', type: 'opened', title: 'Door Opened', time: '12:00 PM', date: 'Today, February 14, 2026', dateKey: '2026-02-14' },
      { id: '3', type: 'closed', title: 'Door Closed', time: 'Just Now', date: 'February 14, 2026', dateKey: '2026-02-14' },
    ],
  },
  {
    label: 'YESTERDAY',
    events: [
      { id: '4', type: 'opened', title: 'Door Opened', time: '12:00 PM', date: 'February 13, 2026', dateKey: '2026-02-13' },
      { id: '5', type: 'opened', title: 'Door Opened', time: '12:00 PM', date: 'February 13, 2026', dateKey: '2026-02-13' },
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
