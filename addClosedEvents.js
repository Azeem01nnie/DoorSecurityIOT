// Script to add Door Closed events to Firebase
// Run this script to ensure the app shows "CLOSED" status

import { addDoorClosedEvents } from './services/firebase.js';

console.log('🔒 Starting Door Closed data injection...');

addDoorClosedEvents().then(success => {
  if (success) {
    console.log('✅ Door Closed events added successfully!');
    console.log('📱 The app should now show status: CLOSED');
    console.log('🔄 Refresh the app to see changes');
  } else {
    console.log('❌ Failed to add Door Closed events');
  }
}).catch(error => {
  console.error('❌ Error running script:', error);
});
