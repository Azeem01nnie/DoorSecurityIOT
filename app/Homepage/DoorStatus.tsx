import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FirebaseDoorEvent, firebaseEventService } from '@/services';
import { FONT_BOLD, FONT_REGULAR, GRAY_500, GREEN, RED } from '../../constants/tokens';

const DoorClosedSvg = require('../../assets/images/DoorClosed.svg');
const DoorOpenedSvg = require('../../assets/images/DoorOpened.svg');

interface DoorStatusProps {
  status?: 'open' | 'closed';
  sinceTime?: string;
  date?: string;
}

export function DoorStatus({
  status = 'closed',
  sinceTime = '3:14 PM',
  date = 'Today, February 14, 2026',
}: DoorStatusProps): React.JSX.Element {
  const [currentStatus, setCurrentStatus] = useState<'open' | 'closed'>(status);
  const [lastEvent, setLastEvent] = useState<FirebaseDoorEvent | null>(null);
  const [lastUpdateTime, setLastUpdateTime] = useState<string>(sinceTime);

  useEffect(() => {
    // GET REAL-TIME DATA FROM FIREBASE DATABASE
    console.log('🔍 Starting real-time door status monitoring...');
    console.log('🔥 Firebase availability check:');
    console.log('   - Firebase config exists:', !!firebaseEventService);
    
    // Test Firebase connection immediately
    try {
      const testResult = (firebaseEventService as any).testFirebaseConnection?.();
      console.log('   - Firebase test result:', testResult);
    } catch (error) {
      console.log('   - Firebase test error:', error);
    }
    
    // Initial fetch to get current status immediately
    const fetchInitialStatus = async () => {
      try {
        console.log('📡 DoorStatus: Fetching initial status...');
        const events = await firebaseEventService.getAllEvents();
        if (events.length > 0) {
          const latestEvent = events[0];
          console.log('📋 DoorStatus: Initial event:', latestEvent.type, latestEvent.title);
          
          const newStatus = latestEvent.type === 'opened' ? 'open' : 'closed';
          console.log(`🔄 DoorStatus: Initial status update to ${newStatus}`);
          
          setLastEvent(latestEvent);
          setCurrentStatus(newStatus);
          setLastUpdateTime(latestEvent.time || 'Just Now');
          
          console.log(`✅ DoorStatus: Initial status set to ${newStatus.toUpperCase()}`);
        }
      } catch (error) {
        console.error('❌ DoorStatus: Error fetching initial status:', error);
      }
    };
    
    // Fetch initial status immediately
    fetchInitialStatus();
    
    // Subscribe to Firebase events for real-time updates
    const unsubscribe = firebaseEventService.subscribeToEvents((events: FirebaseDoorEvent[]) => {
      console.log('📡 DoorStatus: Real-time door status update received:');
      console.log(`   - Total events: ${events.length}`);
      
      if (events.length > 0) {
        // Get the most recent event (events are typically ordered by timestamp)
        const latestEvent = events[0];
        console.log('📋 DoorStatus: Latest event details:');
        console.log(`   - ID: ${latestEvent.id}`);
        console.log(`   - Type: ${latestEvent.type}`);
        console.log(`   - Title: ${latestEvent.title}`);
        console.log(`   - Time: ${latestEvent.time}`);
        console.log(`   - Date: ${latestEvent.date}`);
        console.log(`   - Timestamp: ${latestEvent.timestamp}`);
        console.log(`   - Raw event:`, latestEvent);
        
        // Check if this is mock data or real data
        const isMockData = latestEvent.id.startsWith('mock-');
        console.log(`   - Data source: ${isMockData ? 'MOCK DATA' : 'REAL FIREBASE'}`);
        
        setLastEvent(latestEvent);
        
        // Update door status based on latest event type
        const newStatus = latestEvent.type === 'opened' ? 'open' : 'closed';
        console.log(`🔄 DoorStatus: Updating door status from ${currentStatus} to ${newStatus}`);
        
        // Log specific door status changes
        if (latestEvent.type === 'closed') {
          console.log('🚪 DoorStatus: DOOR STATUS UPDATED TO CLOSED:');
          console.log(`   - Previous status: ${currentStatus.toUpperCase()}`);
          console.log(`   - New status: CLOSED`);
          console.log(`   - Event: ${latestEvent.title} at ${latestEvent.time}`);
          console.log(`   - Reason: Door was closed`);
        } else if (latestEvent.type === 'opened') {
          console.log('🚪 DoorStatus: DOOR STATUS UPDATED TO OPENED:');
          console.log(`   - Previous status: ${currentStatus.toUpperCase()}`);
          console.log(`   - New status: OPENED`);
          console.log(`   - Event: ${latestEvent.title} at ${latestEvent.time}`);
          console.log(`   - Reason: Door was opened`);
        }
        
        setCurrentStatus(newStatus);
        
        // Format the time from the event
        if (latestEvent.timestamp) {
          const eventTime = new Date(latestEvent.timestamp);
          const now = new Date();
          const diffInMinutes = Math.floor((now.getTime() - eventTime.getTime()) / (1000 * 60));
          
          let timeString = '';
          if (diffInMinutes < 1) {
            timeString = 'Just Now';
          } else if (diffInMinutes < 60) {
            timeString = `${diffInMinutes} minutes ago`;
          } else if (diffInMinutes < 1440) {
            const hours = Math.floor(diffInMinutes / 60);
            timeString = `${hours} hour${hours > 1 ? 's' : ''} ago`;
          } else {
            timeString = eventTime.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              hour12: true
            });
          }
          
          console.log(`⏰ DoorStatus: Time formatted: ${timeString}`);
          setLastUpdateTime(timeString);
        } else {
          console.log(`⏰ DoorStatus: Using event time: ${latestEvent.time}`);
          setLastUpdateTime(latestEvent.time || sinceTime);
        }
        
        console.log(`✅ DoorStatus: Door status updated to: ${newStatus.toUpperCase()} at ${lastUpdateTime}`);
      } else {
        console.log('⚠️ DoorStatus: No events found, keeping default status');
      }
    });

    // Cleanup subscription on unmount
    return () => {
      console.log('🧹 DoorStatus: Cleaning up door status subscription');
      firebaseEventService.unsubscribeEvents();
    };
  }, []);

  const isClosed = currentStatus === 'closed';
  const DoorSrc = isClosed ? DoorClosedSvg : DoorOpenedSvg;

  const DoorIcon = (
    <Image source={DoorSrc} style={styles.doorImage} contentFit="contain" />
  );

  // Format the status text as requested
  const statusText = isClosed ? 'CLOSED' : 'OPENED';

  // Manual test function - call this from browser console
  const testDoorStatus = () => {
    console.log('🧪 Manual Door Status Test:');
    console.log(`   - Current status: ${currentStatus}`);
    console.log(`   - Status text: ${statusText}`);
    console.log(`   - Is closed: ${isClosed}`);
    console.log(`   - Should show CLOSED: ${isClosed ? 'YES' : 'NO'}`);
    console.log(`   - Last event:`, lastEvent);
    console.log(`   - Last event type: ${lastEvent?.type}`);
    console.log(`   - Last update time: ${lastUpdateTime}`);
    console.log(`   - Firebase service available:`, !!firebaseEventService);
    
    // Test Firebase connection
    try {
      (firebaseEventService as any).testFirebaseConnection?.();
    } catch (error) {
      console.log('   - Firebase test error:', error);
    }
  };

  // Manual function to force CLOSED status - call this from browser console
  const forceClosedStatus = () => {
    console.log('🔒 Forcing door status to CLOSED...');
    console.log('   - Previous status:', currentStatus);
    console.log('   - Setting to: closed');
    
    setCurrentStatus('closed');
    setLastUpdateTime('Just Now');
    setLastEvent({
      id: 'manual-override',
      type: 'closed',
      title: 'Door Closed',
      time: 'Just Now',
      date: new Date().toLocaleDateString([], {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      timestamp: Date.now()
    });
    
    console.log('✅ Door status forced to CLOSED');
    console.log('   - New status: closed');
    console.log('   - New text: CLOSED');
    console.log('   - Color: GREEN');
  };

  // Manual function to force OPENED status - call this from browser console
  const forceOpenedStatus = () => {
    console.log('🔓 Forcing door status to OPENED...');
    console.log('   - Previous status:', currentStatus);
    console.log('   - Setting to: opened');
    
    setCurrentStatus('open');
    setLastUpdateTime('Just Now');
    setLastEvent({
      id: 'manual-override',
      type: 'opened',
      title: 'Door Opened',
      time: 'Just Now',
      date: new Date().toLocaleDateString([], {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      timestamp: Date.now()
    });
    
    console.log('✅ Door status forced to OPENED');
    console.log('   - New status: opened');
    console.log('   - New text: OPENED');
    console.log('   - Color: RED');
  };

  // Make test functions available globally for console debugging
  if (typeof window !== 'undefined') {
    (window as any).testDoorStatus = testDoorStatus;
    (window as any).forceClosedStatus = forceClosedStatus;
    (window as any).forceOpenedStatus = forceOpenedStatus;
    (window as any).addClosedEventsToFirebase = async () => {
      try {
        const { addDoorClosedEvents } = await import('../../services');
        const success = await addDoorClosedEvents();
        console.log(success ? '✅ Door Closed events added' : '❌ Failed to add events');
        return success;
      } catch (error) {
        console.error('❌ Error adding Door Closed events:', error);
        return false;
      }
    };
    console.log('💡 Door Status test functions available:');
    console.log('   - testDoorStatus() - Check current status');
    console.log('   - forceClosedStatus() - Force status to CLOSED');
    console.log('   - forceOpenedStatus() - Force status to OPENED');
    console.log('   - addClosedEventsToFirebase() - Add Door Closed events to Firebase');
  }

  return (
    <View style={styles.doorSection}>
      {DoorIcon}
      <Text
        style={[
          styles.doorStatus,
          { color: isClosed ? GREEN : RED },
        ]}
      >
        {statusText}
      </Text>
      
      {/* Visual indicator for closed status */}
      {isClosed && (
        <View style={styles.closedIndicator}>
          <Text style={styles.closedIndicatorText}>🔒 SECURED</Text>
        </View>
      )}
      
      <Text style={styles.doorTime}>Since {lastUpdateTime},</Text>
      <Text style={styles.doorDate}>{lastEvent?.date || date}</Text>
      
      {/* Debug info - remove later */}
      {process.env.NODE_ENV === 'development' && (
        <View style={styles.debugInfo}>
          <Text style={styles.debugText}>
            Status: {currentStatus} | Events: {lastEvent ? 'YES' : 'NO'}
          </Text>
          <Text style={styles.debugText}>
            Latest: {lastEvent?.type?.toUpperCase() || 'NONE'}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  doorSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  doorImage: {
    width: 200,
    height: 200,
  },
  doorStatus: {
    fontSize: 28,
    fontFamily: FONT_BOLD,
  },
  doorTime: {
    fontSize: 14,
    fontFamily: FONT_REGULAR,
    color: GRAY_500,
    marginTop: 4,
  },
  doorDate: {
    fontSize: 14,
    fontFamily: FONT_REGULAR,
    color: GRAY_500,
  },
  debugInfo: {
    marginTop: 8,
    padding: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
  },
  debugText: {
    fontSize: 10,
    color: '#fff',
    fontFamily: FONT_REGULAR,
  },
  closedIndicator: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: GREEN,
  },
  closedIndicatorText: {
    fontSize: 12,
    fontFamily: FONT_BOLD,
    color: GREEN,
    letterSpacing: 1,
  },
});
