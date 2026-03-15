// Test Firebase connection and fetch real data
const { initializeFirebaseApp, firebaseEventService, testFirebaseConnection, add5RecentEvents } = require('./services/firebase.ts');

async function testFirebaseData() {
  console.log('🔥 Testing Firebase Connection and Data Fetch...');
  
  try {
    // Test connection
    console.log('\n1. Testing Firebase connection...');
    const connectionTest = testFirebaseConnection();
    console.log('Connection test result:', connectionTest);
    
    // Initialize Firebase if needed
    if (!connectionTest) {
      console.log('\n2. Initializing Firebase...');
      const initResult = initializeFirebaseApp();
      console.log('Firebase initialization result:', initResult);
    }
    
    // Fetch real events
    console.log('\n3. Fetching real events from Firebase...');
    const events = await firebaseEventService.getAllEvents();
    console.log(`✅ Found ${events.length} events in Firebase`);
    
    if (events.length > 0) {
      console.log('\n📋 Real Firebase Events:');
      events.forEach((event, index) => {
        console.log(`   ${index + 1}. ${event.type.toUpperCase()} - ${event.title}`);
        console.log(`      Time: ${event.time}`);
        console.log(`      Date: ${event.date}`);
        console.log(`      ID: ${event.id}`);
        console.log(`      Timestamp: ${event.timestamp}`);
        console.log(`      Has Image: ${!!event.image_base64 ? 'YES' : 'NO'}`);
        console.log('');
      });
    } else {
      console.log('⚠️ No events found in Firebase database');
      console.log('💡 Would you like to add some test events?');
      console.log('   Run: add5RecentEvents()');
    }
    
    return events;
  } catch (error) {
    console.error('❌ Error testing Firebase:', error);
    return [];
  }
}

// Run the test
testFirebaseData().then(events => {
  console.log('\n🎉 Firebase test completed!');
  console.log(`📊 Total events retrieved: ${events.length}`);
});

module.exports = { testFirebaseData };
