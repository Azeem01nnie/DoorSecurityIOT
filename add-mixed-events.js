// Add mixed test events (opened and closed) to Firebase
const { initializeFirebaseApp, firebaseEventService } = require('./services/firebase.ts');

async function addMixedTestEvents() {
  console.log('🔥 Adding mixed test events (opened & closed) to Firebase...');
  
  try {
    // Initialize Firebase if needed
    initializeFirebaseApp();
    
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
      const result = await firebaseEventService.addEvent({
        type: event.event_type, // 'opened' or 'closed'
        title: event.event_type === 'opened' ? 'Door Opened' : 'Door Closed',
        time: new Date(event.timestamp).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        }),
        date: new Date(event.timestamp).toLocaleDateString([], {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
        image_base64: event.image_base64
      });
      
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
    
    // Now fetch and display the events
    console.log('\n📡 Fetching events to verify...');
    const fetchedEvents = await firebaseEventService.getAllEvents();
    console.log(`✅ Retrieved ${fetchedEvents.length} events from Firebase`);
    
    fetchedEvents.forEach((event, index) => {
      console.log(`   ${index + 1}. ${event.type.toUpperCase()} - ${event.title} at ${event.time}`);
    });
    
    return true;
  } catch (error) {
    console.error('❌ Error adding mixed events to Firebase:', error);
    return false;
  }
}

// Run the function
addMixedTestEvents().then(success => {
  if (success) {
    console.log('\n🎯 Mixed events added successfully!');
    console.log('🔄 Refresh your app to see both opened and closed events');
  } else {
    console.log('\n❌ Failed to add events');
  }
});

module.exports = { addMixedTestEvents };
