import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FONT_BOLD, FONT_MEDIUM, FONT_SEMIBOLD, PRIMARY_BLUE, RED } from '../Homepage/constants';

const AccountIcon = require('../../assets/images/Account_icon.svg');
const PrivSecuIcon = require('../../assets/images/PrivSecu_icon.svg');
const NotifIcon = require('../../assets/images/notif_icon.svg');
const DeleteAccIcon = require('../../assets/images/Deleteacc_icon.svg');
const LogoutIcon = require('../../assets/images/Logout_icon.svg');

const DEFAULT_AVATAR = 'https://i.pravatar.cc/300?u=jane';

interface SettingsItemProps {
  icon: number;
  label: string;
  labelColor?: string;
  isLast?: boolean;
  onPress?: () => void;
}

function SettingsItem({
  icon,
  label,
  labelColor = '#1F2937',
  isLast,
  onPress,
}: SettingsItemProps) {
  return (
    <TouchableOpacity
      style={[styles.settingsItem, isLast && styles.settingsItemLast]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image source={icon} style={styles.itemIcon} contentFit="contain" />
      <Text style={[styles.itemLabel, { color: labelColor }]}>{label}</Text>
      <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
    </TouchableOpacity>
  );
}

export function SettingsView() {
  return (
    <View style={styles.container}>
      <View style={styles.profileSection}>
        <Image
          source={DEFAULT_AVATAR}
          style={styles.avatar}
          contentFit="cover"
        />
        <Text style={styles.userName}>Jane Doe</Text>
      </View>

      <Text style={styles.sectionLabel}>PROFILE</Text>
      <View style={styles.section}>
        <SettingsItem icon={AccountIcon} label="Account Information" />
        <SettingsItem icon={PrivSecuIcon} label="Privacy & Security" isLast />
      </View>

      <Text style={styles.sectionLabel}>SETTINGS</Text>
      <View style={styles.section}>
        <SettingsItem icon={NotifIcon} label="Notifications" isLast />
      </View>

      <Text style={styles.sectionLabel}>ACCOUNT</Text>
      <View style={styles.section}>
        <SettingsItem
          icon={DeleteAccIcon}
          label="Delete Account"
          labelColor={RED}
        />
        <SettingsItem icon={LogoutIcon} label="Logout" isLast />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#E5E7EB',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  userName: {
    fontSize: 22,
    fontFamily: FONT_BOLD,
    color: PRIMARY_BLUE,
    marginTop: 12,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: FONT_SEMIBOLD,
    color: '#9CA3AF',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 16,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingsItemLast: {
    borderBottomWidth: 0,
  },
  itemIcon: {
    width: 40,
    height: 40,
  },
  itemLabel: {
    flex: 1,
    fontSize: 16,
    fontFamily: FONT_MEDIUM,
  },
});
