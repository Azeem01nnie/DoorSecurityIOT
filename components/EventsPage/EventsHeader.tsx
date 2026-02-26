import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform } from 'react-native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MIN_TOP_INSET = 44;

export function EventsHeader() {
  const insets = useSafeAreaInsets();
  const paddingTop = Platform.OS === 'web' ? MIN_TOP_INSET : insets.top;

  return (
    <View style={[styles.container, { paddingTop }]}>
      <TouchableOpacity onPress={() => router.navigate('/(tabs)')} style={styles.backButton}>
        <MaterialCommunityIcons name="chevron-left" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
