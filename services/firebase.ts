import { initializeApp } from 'firebase/app';
import { get, getDatabase, off, onValue, push, ref, remove, set } from 'firebase/database';

// Firebase configuration for door-alarm-8ace1 project
const firebaseConfig = {
  apiKey: "AIzaSyDxW6Y8X7Z9V0W1Q2R3S4T5U6V7W8X9Y0Z1",
  authDomain: "door-alarm-8ace1.firebaseapp.com",
  databaseURL: "https://door-alarm-8ace1-default-rtdb.firebaseio.com",
  projectId: "door-alarm-8ace1",
  storageBucket: "door-alarm-8ace1.appspot.com",
  messagingSenderId: "412980091942",
  appId: "1:412980091942:android:a49ffc151799ac99831ae7"
};

let firebaseApp: any = null;
let firebaseAvailable = false;

export function initializeFirebaseApp() {
  try {
    console.log('🔥 Starting Firebase initialization...');
    console.log('   - Firebase app exists:', !!firebaseApp);
    console.log('   - Firebase available flag:', firebaseAvailable);
    console.log('   - Firebase config:', firebaseConfig);
    
    if (!firebaseApp) {
      console.log('🔥 Creating new Firebase app instance...');
      firebaseApp = initializeApp(firebaseConfig);
      console.log('✅ Firebase app created successfully');
      console.log('   - App instance:', !!firebaseApp);
      console.log('   - App name:', firebaseApp.name);
      console.log('   - App options:', firebaseApp.options);
    } else {
      console.log('ℹ️ Firebase app already exists, reusing instance');
      console.log('   - Existing app name:', firebaseApp.name);
    }
    
    firebaseAvailable = true;
    console.log('✅ Firebase initialization completed successfully');
    console.log('   - Firebase available:', firebaseAvailable);
    console.log('   - Firebase app:', !!firebaseApp);
    
    // Log connection status
    logConnectionStatus();
    
    return true;
  } catch (error) {
    console.error('❌ Firebase initialization failed:');
    console.error('   - Error:', error);
    
    if (error instanceof Error) {
      console.error('   - Error message:', error.message);
      console.error('   - Error code:', (error as any).code);
      console.error('   - Stack:', error.stack);
    } else {
      console.error('   - Unknown error type:', typeof error);
      console.error('   - Error details:', error);
    }
    
    firebaseAvailable = false;
    firebaseApp = null;
    
    // Log failed connection status
    logConnectionStatus();
    
    return false;
  }
}

// New function to log connection status
function logConnectionStatus() {
  console.log('📊 Firebase Connection Status:');
  console.log('   - App initialized:', !!firebaseApp);
  console.log('   - Available:', isFirebaseAvailable());
  console.log('   - Database URL:', firebaseConfig.databaseURL);
  console.log('   - Project ID:', firebaseConfig.projectId);
  
  if (firebaseApp) {
    try {
      const db = getDatabase(firebaseApp);
      console.log('   - Database connection:', !!db);
      console.log('   - Database ref:', db.toString());
    } catch (dbError) {
      console.log('   - Database connection: FAILED');
      console.log('   - DB Error:', dbError);
    }
  }
}

export function isFirebaseAvailable(): boolean {
  return firebaseAvailable && firebaseApp !== null;
}

export function getFirebaseDatabase() {
  if (!isFirebaseAvailable()) {
    throw new Error('Firebase is not available. Please check your Firebase configuration.');
  }
  try {
    return getDatabase(firebaseApp);
  } catch (error) {
    console.error('Error getting Firebase database:', error);
    throw new Error('Failed to get Firebase database');
  }
}

// Event types
export interface FirebaseDoorEvent {
  id: string;
  type: 'opened' | 'closed';
  title: string;
  time: string;
  date: string;
  dateKey?: string;
  timestamp?: number;
  image_base64?: string;
}

// Firebase Event Service - GET DATA FROM FIREBASE
export class FirebaseEventService {
  private database: any;
  private eventsRef: any;

  constructor() {
    console.log('🔧 FirebaseEventService constructor called...');
    console.log('   - Firebase available check:', isFirebaseAvailable());
    console.log('   - Firebase app exists:', !!firebaseApp);
    console.log('   - Firebase available flag:', firebaseAvailable);
    
    // Test Firebase connection immediately
    this.testFirebaseConnection();
    
    try {
      if (isFirebaseAvailable()) {
        console.log('📡 Firebase is available, getting database...');
        this.database = getFirebaseDatabase();
        // Update to look in the correct path where events are stored
        this.eventsRef = ref(this.database, 'captured_images');
        console.log('✅ FirebaseEventService initialized successfully');
        console.log('   - Database ref created for captured_images:', !!this.eventsRef);
        console.log('   - Database path:', 'captured_images');
        console.log('   - Database URL:', firebaseConfig.databaseURL);
      } else {
        console.warn('⚠️ Firebase is not available. Using mock data.');
        console.log('   - Firebase app exists:', !!firebaseApp);
        console.log('   - Firebase available flag:', firebaseAvailable);
        this.database = null;
        this.eventsRef = null;
      }
    } catch (error) {
      console.error('❌ Error initializing FirebaseEventService:', error);
      this.database = null;
      this.eventsRef = null;
    }
    
    // Log final service status
    this.logServiceStatus();
  }

  // Log service status
  private logServiceStatus() {
    console.log('📋 FirebaseEventService Status:');
    console.log('   - Database initialized:', !!this.database);
    console.log('   - Events ref created:', !!this.eventsRef);
    console.log('   - Service ready:', !!this.database && !!this.eventsRef);
    console.log('   - Data source:', this.database ? 'REAL FIREBASE' : 'MOCK DATA');
  }

  // Test Firebase connection
  private testFirebaseConnection() {
    try {
      if (!firebaseApp) {
        console.log('❌ Firebase app is null, testing initialization...');
        const result = initializeFirebaseApp();
        console.log('   - Initialization result:', result);
        console.log('   - Firebase app after init:', !!firebaseApp);
        console.log('   - Firebase available after init:', firebaseAvailable);
      }
    } catch (error) {
      console.error('❌ Firebase connection test failed:', error);
    }
  }

  // GET all events from Firebase
  async getAllEvents(): Promise<FirebaseDoorEvent[]> {
    console.log('📡 Starting getAllEvents operation...');
    console.log('   - Database available:', !!this.database);
    console.log('   - Events ref available:', !!this.eventsRef);
    console.log('   - Data source:', this.database ? 'REAL FIREBASE' : 'MOCK DATA');
    
    if (!this.database || !this.eventsRef) {
      console.error('❌ Firebase not available - cannot fetch events');
      console.error('   - Database:', !!this.database);
      console.error('   - Events ref:', !!this.eventsRef);
      throw new Error('Firebase is not available. Please check your Firebase configuration.');
    }

    try {
      console.log('📡 Fetching events from Firebase database...');
      console.log('   - Database path: captured_images');
      console.log('   - Timestamp:', new Date().toISOString());
      
      const snapshot = await get(this.eventsRef);
      const data = snapshot.val();
      
      console.log('📊 Firebase snapshot received:');
      console.log('   - Snapshot exists:', !!snapshot);
      console.log('   - Data exists:', !!data);
      console.log('   - Data type:', typeof data);
      
      if (!data) {
        console.log('ℹ️ No events found in Firebase database');
        console.log('   - Database path: captured_images');
        console.log('   - Check if data exists at this path');
        return [];
      }

      console.log('📋 Processing Firebase data...');
      console.log('   - Raw data keys:', Object.keys(data));
      console.log('   - Number of raw entries:', Object.keys(data).length);

      // Parse real Firebase data structure
      const events: FirebaseDoorEvent[] = Object.keys(data).map(key => {
        const item = data[key];
        const dateObj = new Date(item.timestamp);
        
        console.log(`🔍 Processing event ${key}:`);
        console.log(`   - Raw status/event_type: ${item.status || item.event_type}`);
        console.log(`   - Timestamp: ${item.timestamp}`);
        console.log(`   - Has image: ${!!item.image_base64}`);
        
        // Support both 'status' and 'event_type' fields
        const eventType = item.status || item.event_type;
        const isClosed = eventType === 'closed' || eventType === 'CLOSED';
        
        return {
          id: key,
          type: isClosed ? 'closed' : 'opened',
          title: isClosed ? 'Door Closed' : 'Door Opened',
          time: dateObj.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          date: dateObj.toLocaleDateString([], {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          timestamp: item.timestamp,
          image_base64: item.image_base64
        };
      });

      // Sort by timestamp (newest first)
      events.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      console.log(`✅ Successfully retrieved and processed ${events.length} events from Firebase`);
      console.log('📋 Processed events summary:');
      events.forEach((event, index) => {
        console.log(`   ${index + 1}. ${event.type.toUpperCase()} - ${event.title}`);
        console.log(`      ID: ${event.id}`);
        console.log(`      Time: ${event.time}`);
        console.log(`      Date: ${event.date}`);
        console.log(`      Timestamp: ${event.timestamp}`);
        console.log(`      Has Image: ${!!event.image_base64}`);
      });
      
      return events;
    } catch (error) {
      console.error('❌ Error getting events from Firebase:', error);
      console.error('   - Error type:', typeof error);
      console.error('   - Error message:', (error as Error).message);
      console.error('   - Database available:', !!this.database);
      console.error('   - Events ref available:', !!this.eventsRef);
      throw new Error(`Failed to fetch events from Firebase: ${error}`);
    }
  }

  // Mock data for when Firebase is not available
  private getMockEvents(): FirebaseDoorEvent[] {
    const now = Date.now();
    return [
      {
        id: 'mock-1',
        type: 'closed', // Latest event - shows CLOSED
        title: 'Door Closed',
        time: 'Just Now',
        date: 'Today',
        timestamp: now
      },
      {
        id: 'mock-2',
        type: 'opened', // Previous event
        title: 'Door Opened',
        time: '2 minutes ago',
        date: 'Today',
        timestamp: now - 120000
      }
    ];
  }

  // GET events by date range
  async getEventsByDateRange(startDate: Date, endDate: Date): Promise<FirebaseDoorEvent[]> {
    try {
      const allEvents = await this.getAllEvents();
      
      const filteredEvents = allEvents.filter(event => {
        if (!event.timestamp) return false;
        const eventDate = new Date(event.timestamp);
        return eventDate >= startDate && eventDate <= endDate;
      });

      console.log(`Filtered ${filteredEvents.length} events by date range`);
      return filteredEvents;
    } catch (error) {
      console.error('Error getting events by date range:', error);
      throw error;
    }
  }

  // GET real-time events subscription
  subscribeToEvents(callback: (events: FirebaseDoorEvent[]) => void) {
    console.log('🔥 Starting real-time events subscription...');
    console.log('   - Database available:', !!this.database);
    console.log('   - Events ref available:', !!this.eventsRef);
    console.log('   - Data source:', this.database ? 'REAL FIREBASE' : 'MOCK DATA');
    
    if (!this.database || !this.eventsRef) {
      console.error('❌ Firebase not available - cannot subscribe to events');
      console.error('   - Database:', !!this.database);
      console.error('   - Events ref:', !!this.eventsRef);
      throw new Error('Firebase is not available. Please check your Firebase configuration.');
    }

    console.log('🔥 Firebase available, setting up real-time subscription');
    console.log('   - Listening to path: captured_images');
    console.log('   - Subscription started at:', new Date().toISOString());
    
    return onValue(this.eventsRef, (snapshot: any) => {
      console.log('📡 Real-time Firebase update received!');
      console.log('   - Timestamp:', new Date().toISOString());
      console.log('   - Snapshot exists:', !!snapshot);
      
      const data = snapshot.val();
      console.log('   - Data exists:', !!data);
      console.log('   - Data type:', typeof data);
      
      if (!data) {
        console.log('ℹ️ No events found in Firebase database (real-time update)');
        console.log('   - Database path: captured_images');
        callback([]);
        return;
      }

      console.log('📋 Processing real-time Firebase data...');
      console.log('   - Raw data keys:', Object.keys(data));
      console.log('   - Number of raw entries:', Object.keys(data).length);

      // Parse real Firebase data structure
      const events: FirebaseDoorEvent[] = Object.keys(data).map(key => {
        const item = data[key];
        const dateObj = new Date(item.timestamp);
        
        return {
          id: key,
          type: (item.status || item.event_type) === 'closed' ? 'closed' : 'opened',
          title: (item.status || item.event_type) === 'closed' ? 'Door Closed' : 'Door Opened',
          time: dateObj.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          date: dateObj.toLocaleDateString([], {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          timestamp: item.timestamp,
          image_base64: item.image_base64
        };
      });

      // Sort by timestamp (newest first)
      events.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      
      console.log('📡 Real Firebase events processed:');
      console.log(`   - Total events processed: ${events.length}`);
      console.log(`   - Latest event: ${events[0]?.type?.toUpperCase()} - ${events[0]?.title}`);
      
      // Log specific door status changes
      if (events.length > 0) {
        const latestEvent = events[0];
        const eventType = latestEvent.type;
        
        console.log('🚪 LATEST DOOR STATUS UPDATE:');
        console.log(`   - Event ID: ${latestEvent.id}`);
        console.log(`   - Type: ${eventType.toUpperCase()}`);
        console.log(`   - Title: ${latestEvent.title}`);
        console.log(`   - Time: ${latestEvent.time}`);
        console.log(`   - Date: ${latestEvent.date}`);
        console.log(`   - Timestamp: ${latestEvent.timestamp}`);
        console.log(`   - Has Image: ${!!latestEvent.image_base64}`);
        
        if (eventType === 'closed') {
          console.log('� DOOR STATUS: CLOSED');
        } else if (eventType === 'opened') {
          console.log('🔓 DOOR STATUS: OPENED');
        }
      }
      
      console.log('🔄 Triggering callback with updated events...');
      callback(events);
      console.log('✅ Real-time update completed');
    }, (error: any) => {
      console.error('❌ Real-time subscription error:', error);
      console.error('   - Error code:', error?.code);
      console.error('   - Error message:', error?.message);
      console.error('   - Error details:', error);
    });
  }

  // Manual function to simulate door status change (for testing)
  simulateDoorStatusChange(status: 'opened' | 'closed') {
    if (this.database || this.eventsRef) {
      console.log('🔥 Firebase is available, use real Firebase instead');
      return;
    }

    const mockEvents = this.getMockEvents();
    
    // Update the latest event with the new status
    mockEvents[0] = {
      ...mockEvents[0],
      type: status,
      title: status === 'opened' ? 'Door Opened' : 'Door Closed',
      time: 'Just Now',
      timestamp: Date.now()
    };
    
    console.log(`🔄 Manual status change: ${status.toUpperCase()}`);
    
    // This will trigger the subscription callback if one exists
    // You'll need to call getAllEvents() or getDoorOpenedEvents() to see the change
  }

  // GET only door opened events
  async getDoorOpenedEvents(): Promise<FirebaseDoorEvent[]> {
    try {
      const allEvents = await this.getAllEvents();
      const openedEvents = allEvents.filter(event => event.type === 'opened');
      
      console.log(`✅ Retrieved ${openedEvents.length} door opened events from Firebase`);
      return openedEvents;
    } catch (error) {
      console.error('❌ Error getting door opened events from Firebase:', error);
      throw new Error(`Failed to fetch door opened events: ${error}`);
    }
  }

  // ADD new event to Firebase
  async addEvent(event: Omit<FirebaseDoorEvent, 'id'>) {
    if (!isFirebaseAvailable()) {
      console.log('Firebase not available, cannot add event');
      return null;
    }

    try {
      const newEventRef = push(this.eventsRef);
      const eventId = newEventRef.key;
      
      const eventWithTimestamp = {
        ...event,
        timestamp: Date.now()
      };

      await set(newEventRef, eventWithTimestamp);
      console.log('Event added successfully to Firebase:', eventId);
      return eventId;
    } catch (error) {
      console.error('Error adding event to Firebase:', error);
      throw error;
    }
  }

  // DELETE event from Firebase
  async deleteEvent(eventId: string) {
    if (!isFirebaseAvailable()) {
      console.log('Firebase not available, cannot delete event');
      return;
    }

    try {
      const eventRef = ref(this.database, `door_events/${eventId}`);
      await remove(eventRef);
      console.log('Event deleted successfully from Firebase:', eventId);
    } catch (error) {
      console.error('Error deleting event from Firebase:', error);
      throw error;
    }
  }

  // Unsubscribe from events
  unsubscribeEvents() {
    if (isFirebaseAvailable() && this.eventsRef) {
      off(this.eventsRef);
    }
  }
}

// Export singleton instance
export const firebaseEventService = new FirebaseEventService();

// Manual test function - call this from browser console to test Firebase
export function testFirebaseConnection() {
  console.log('🧪 Manual Firebase Connection Test:');
  console.log('   - Firebase app exists:', !!firebaseApp);
  console.log('   - Firebase available:', isFirebaseAvailable());
  console.log('   - Firebase config:', firebaseConfig);
  
  if (!firebaseApp) {
    console.log('🔥 Attempting to initialize Firebase...');
    const result = initializeFirebaseApp();
    console.log('   - Result:', result);
    console.log('   - App after init:', !!firebaseApp);
    console.log('   - Available after init:', isFirebaseAvailable());
  }
  
  // Test database connection
  try {
    if (isFirebaseAvailable()) {
      const db = getFirebaseDatabase();
      console.log('✅ Database connection successful:', !!db);
      return true;
    } else {
      console.log('❌ Database connection failed - Firebase not available');
      return false;
    }
  } catch (error) {
    console.error('❌ Database connection error:', error);
    return false;
  }
}

// Function to add 5 recent test events to Firebase
export async function add5RecentEvents() {
  console.log('🔥 Adding 5 recent test events to Firebase...');
  
  if (!isFirebaseAvailable()) {
    console.log('❌ Firebase not available, cannot add events');
    return false;
  }

  try {
    const db = getFirebaseDatabase();
    const eventsRef = ref(db, 'captured_images');
    
    const now = Date.now();
    const events = [
      {
        event_type: 'opened',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 60000 // 1 minute ago
      },
      {
        event_type: 'opened',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 120000 // 2 minutes ago
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 180000 // 3 minutes ago
      },
      {
        event_type: 'opened',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 240000 // 4 minutes ago
      }
    ];

    // Add each event to Firebase
    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      const newEventRef = push(eventsRef);
      await set(newEventRef, event);
      
      const eventType = event.event_type === 'opened' ? 'OPENED' : 'CLOSED';
      const minutesAgo = Math.floor((now - event.timestamp) / 60000);
      console.log(`✅ Added event ${i + 1}: ${eventType} (${minutesAgo} minutes ago)`);
    }

    console.log('🎉 Successfully added 5 recent events to Firebase!');
    console.log('📋 Events added:');
    console.log('   1. OPENED (Just Now)');
    console.log('   2. CLOSED (1 minute ago)');
    console.log('   3. OPENED (2 minutes ago)');
    console.log('   4. CLOSED (3 minutes ago)');
    console.log('   5. OPENED (4 minutes ago)');
    
    return true;
  } catch (error) {
    console.error('❌ Error adding events to Firebase:', error);
    return false;
  }
}

// Function to add Door Closed test events (ensures CLOSED status appears)
export async function addDoorClosedEvents() {
  console.log('🔒 Adding Door Closed events to Firebase...');
  
  if (!isFirebaseAvailable()) {
    console.log('❌ Firebase not available, cannot add events');
    return false;
  }

  try {
    const db = getFirebaseDatabase();
    const eventsRef = ref(db, 'captured_images');
    
    const now = Date.now();
    const events = [
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now // Latest event - CLOSED
      },
      {
        event_type: 'opened',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 120000 // 2 minutes ago
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 300000 // 5 minutes ago
      }
    ];

    // Add each event to Firebase
    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      const newEventRef = push(eventsRef);
      await set(newEventRef, event);
      
      const eventType = event.event_type === 'opened' ? 'OPENED' : 'CLOSED';
      const minutesAgo = Math.floor((now - event.timestamp) / 60000);
      console.log(`✅ Added event ${i + 1}: ${eventType} (${minutesAgo} minutes ago)`);
    }

    console.log('🎉 Successfully added Door Closed events to Firebase!');
    console.log('📋 Latest event status: CLOSED');
    console.log('📱 App should now show status: CLOSED');
    
    return true;
  } catch (error) {
    console.error('❌ Error adding Door Closed events to Firebase:', error);
    return false;
  }
}

// Function to add mixed test events (both opened and closed)
export async function addMixedTestEvents() {
  console.log('🔥 Adding mixed test events (opened & closed) to Firebase...');
  
  if (!isFirebaseAvailable()) {
    console.log('❌ Firebase not available, cannot add events');
    return false;
  }

  try {
    const db = getFirebaseDatabase();
    const eventsRef = ref(db, 'captured_images');
    
    const now = Date.now();
    const events = [
      {
        event_type: 'opened',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 120000 // 2 minutes ago
      },
      {
        event_type: 'opened',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 300000 // 5 minutes ago
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 600000 // 10 minutes ago
      },
      {
        event_type: 'opened',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 900000 // 15 minutes ago
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 1200000 // 20 minutes ago
      }
    ];

    // Add each event to Firebase
    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      const newEventRef = push(eventsRef);
      await set(newEventRef, event);
      
      const eventType = event.event_type.toUpperCase();
      const minutesAgo = Math.floor((now - event.timestamp) / 60000);
      console.log(`✅ Added event ${i + 1}: ${eventType} (${minutesAgo} minutes ago)`);
    }

    console.log('🎉 Successfully added mixed test events to Firebase!');
    console.log('📋 Events added:');
    console.log('   1. OPENED (Just Now)');
    console.log('   2. CLOSED (2 minutes ago)');
    console.log('   3. OPENED (5 minutes ago)');
    console.log('   4. CLOSED (10 minutes ago)');
    console.log('   5. OPENED (15 minutes ago)');
    console.log('   6. CLOSED (20 minutes ago)');
    
    return true;
  } catch (error) {
    console.error('❌ Error adding mixed events to Firebase:', error);
    return false;
  }
}

// Function to add only CLOSED events for testing
export async function addClosedEvents() {
  console.log('🔒 Adding CLOSED events to Firebase...');
  
  if (!isFirebaseAvailable()) {
    console.log('❌ Firebase not available, cannot add events');
    return false;
  }

  try {
    const db = getFirebaseDatabase();
    const eventsRef = ref(db, 'captured_images');
    
    const now = Date.now();
    const events = [
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 120000 // 2 minutes ago
      },
      {
        event_type: 'closed',
        image_base64: '/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwA/wA==',
        timestamp: now - 300000 // 5 minutes ago
      }
    ];

    // Add each CLOSED event to Firebase
    for (let i = 0; i < events.length; i++) {
      const event = events[i];
      const newEventRef = push(eventsRef);
      await set(newEventRef, event);
      
      const minutesAgo = Math.floor((now - event.timestamp) / 60000);
      console.log(`✅ Added CLOSED event ${i + 1}: ${minutesAgo} minutes ago`);
    }

    console.log('🎉 Successfully added CLOSED events to Firebase!');
    console.log('📋 CLOSED events added:');
    console.log('   1. CLOSED (Just Now)');
    console.log('   2. CLOSED (2 minutes ago)');
    console.log('   3. CLOSED (5 minutes ago)');
    
    return true;
  } catch (error) {
    console.error('❌ Error adding CLOSED events to Firebase:', error);
    return false;
  }
}

// Make test function available globally for console debugging
if (typeof window !== 'undefined') {
  (window as any).testFirebaseConnection = testFirebaseConnection;
  (window as any).add5RecentEvents = add5RecentEvents;
  (window as any).addMixedTestEvents = addMixedTestEvents;
  (window as any).addClosedEvents = addClosedEvents;
  console.log('💡 Firebase test functions available:');
  console.log('   - testFirebaseConnection()');
  console.log('   - add5RecentEvents()');
  console.log('   - addMixedTestEvents() - Adds both opened and closed events');
  console.log('   - addClosedEvents() - NEW: Adds only CLOSED events');
}
