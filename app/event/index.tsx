import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  Image,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { initializeApp } from "firebase/app";
import { getDatabase, off, onValue, ref } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDxW6Y8X7Z9V0W1Q2R3S4T5U6V7W8X9Y0Z1",
  authDomain: "door-alarm-8ace1.firebaseapp.com",
  databaseURL: "https://door-alarm-8ace1-default-rtdb.firebaseio.com",
  projectId: "door-alarm-8ace1",
  storageBucket: "door-alarm-8ace1.appspot.com",
  messagingSenderId: "412980091942",
  appId: "1:412980091942:android:a49ffc151799ac99831ae7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export type EventType = "opened" | "closed";

export interface DoorEvent {
  id: string;
  type: EventType;
  title: string;
  time: string;
  date: string;
  dateKey?: string;
  imageBase64?: string;
  timestamp?: number;
}

export default function DoorEventsScreen() {
  const [events, setEvents] = useState<DoorEvent[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Function to manually refresh data
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    console.log('🔄 Manually refreshing events...');
    
    // Force a new subscription to get fresh data
    const databaseRef = ref(database, "captured_images");
    
    const listener = onValue(databaseRef, (snapshot) => {
      const data = snapshot.val();
      console.log('📡 Fresh data received from Firebase');

      if (!data) {
        setEvents([]);
        setRefreshing(false);
        return;
      }

      const eventList: DoorEvent[] = Object.keys(data).map(key => {
        const item = data[key];
        const dateObj = new Date(item.timestamp);

        return {
          id: key,
          type: item.event_type || "opened",
          title: item.event_type === "closed" ? "Door Closed" : "Door Opened",
          time: dateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          date: dateObj.toLocaleDateString([], { year: "numeric", month: "long", day: "numeric" }),
          dateKey: dateObj.toISOString().split("T")[0],
          imageBase64: `data:image/jpeg;base64,${item.image_base64}`,
          timestamp: item.timestamp,
        };
      });

      eventList.sort((a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0));
      setEvents(eventList);
      setRefreshing(false);
      console.log(`✅ Refresh complete: ${eventList.length} events loaded`);
    });

    // Clean up the listener after getting data
    setTimeout(() => {
      off(databaseRef);
    }, 1000);
  }, []);

  useEffect(() => {
    const databaseRef = ref(database, "captured_images");

    const listener = onValue(databaseRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setEvents([]);
        return;
      }

      const eventList: DoorEvent[] = Object.keys(data).map(key => {
        const item = data[key];

        const dateObj = new Date(item.timestamp);

        return {
          id: key,
          type: item.event_type || "opened",
          title: item.event_type === "closed"
            ? "Door Closed"
            : "Door Opened",

          time: dateObj.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),

          date: dateObj.toLocaleDateString([], {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),

          dateKey: dateObj.toISOString().split("T")[0],

          imageBase64: `data:image/jpeg;base64,${item.image_base64}`,

          timestamp: item.timestamp,
        };
      });

      eventList.sort(
        (a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0)
      );

      setEvents(eventList);
    });

    return () => off(databaseRef);
  }, []);

  const renderItem = ({ item }: { item: DoorEvent }) => {
    return (
      <View style={styles.card}>
        {item.imageBase64 && (
          <Image
            source={{ uri: item.imageBase64 }}
            style={styles.image}
          />
        )}

        <Text style={styles.title}>{item.title}</Text>

        <Text style={styles.date}>
          {item.date} • {item.time}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>
        Door Security Events
      </Text>

      <FlatList
        data={events}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#fff"
            colors={["#fff"]}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },

  header: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },

  card: {
    backgroundColor: "#222",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    padding: 10,
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },

  title: {
    color: "white",
    fontSize: 18,
    marginTop: 10,
    fontWeight: "bold",
  },

  date: {
    color: "#bbb",
    marginTop: 5,
  },
});
