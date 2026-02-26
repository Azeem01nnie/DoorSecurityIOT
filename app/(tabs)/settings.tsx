import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FONT_BOLD } from '../../components/Homepage/constants';
import { ParallaxSettingsHeader } from '../../components/SettingsPage/ParallaxSettingsHeader';
import { SettingsView } from '../../components/SettingsPage/SettingsView';

export default function SettingsScreen() {
  return (
    <>
      <StatusBar style="light" />
      <ParallaxSettingsHeader>
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => router.navigate('/(tabs)')}
            style={styles.backButton}
          >
            <MaterialCommunityIcons name="chevron-left" size={28} color="#26658C" />
          </TouchableOpacity>
          <Text style={styles.settingsTitle}>Settings</Text>
          <View style={styles.spacer} />
        </View>
        <SettingsView />
      </ParallaxSettingsHeader>
    </>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsTitle: {
    flex: 1,
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: '#26658C',
    textAlign: 'center',
  },
  spacer: {
    width: 40,
  },
});
