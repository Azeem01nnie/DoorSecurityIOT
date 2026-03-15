import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { ActionFeedbackModal } from '../../components/shared/ActionFeedbackModal';
import { FONT_BOLD, FONT_MEDIUM, PRIMARY_BLUE, RED } from '../../constants/tokens';

const AccountIcon = require('../../assets/images/Account_icon.svg');
const PrivSecuIcon = require('../../assets/images/PrivSecu_icon.svg');
const NotifIcon = require('../../assets/images/notif_icon.svg');
const DeleteAccIcon = require('../../assets/images/Deleteacc_icon.svg');
const LogoutIcon = require('../../assets/images/Logout_icon.svg');
const QuestionIcon = require('../../assets/images/Question_icon.svg');

const DEFAULT_AVATAR = 'https://i.pravatar.cc/300?u=jane';
const PUSH_NOTIFICATIONS_KEY = 'settings_push_notifications_enabled';

interface SettingsItemProps {
  icon: number;
  label: string;
  labelColor?: string;
  isLast?: boolean;
  onPress?: () => void;
  showChevron?: boolean;
}

function SettingsItem({
  icon,
  label,
  labelColor = '#1F2937',
  isLast,
  onPress,
  showChevron = true,
}: SettingsItemProps) {
  return (
    <TouchableOpacity
      style={[styles.settingsItem, isLast && styles.settingsItemLast]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image source={icon} style={styles.itemIcon} contentFit="contain" />
      <Text style={[styles.itemLabel, { color: labelColor }]}>{label}</Text>
      {showChevron ? (
        <MaterialCommunityIcons name="chevron-right" size={24} color="#9CA3AF" />
      ) : null}
    </TouchableOpacity>
  );
}

interface GradientToggleProps {
  value: boolean;
  onToggle: (nextValue: boolean) => void;
}

function GradientToggle({ value, onToggle }: GradientToggleProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onToggle(!value)}
      style={styles.toggleTouch}
    >
      {value ? (
        <LinearGradient
          colors={['#26658C', '#011C40']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.toggleTrack, styles.toggleTrackOn]}
        >
          <View style={styles.toggleThumb} />
        </LinearGradient>
      ) : (
        <View style={[styles.toggleTrack, styles.toggleTrackOff]}>
          <View style={styles.toggleThumb} />
        </View>
      )}
    </TouchableOpacity>
  );
}

export function SettingsView() {
  const [pushNotificationsEnabled, setPushNotificationsEnabled] = useState(true);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadTogglePreference = async () => {
      try {
        const savedValue = await AsyncStorage.getItem(PUSH_NOTIFICATIONS_KEY);
        if (isMounted && savedValue !== null) {
          setPushNotificationsEnabled(savedValue === 'true');
        }
      } catch {
        // Keep default value when storage read fails.
      }
    };

    void loadTogglePreference();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleTogglePushNotifications = (nextValue: boolean) => {
    setPushNotificationsEnabled(nextValue);
    void AsyncStorage.setItem(PUSH_NOTIFICATIONS_KEY, String(nextValue));
  };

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

      <View style={styles.section}>
        <SettingsItem
          icon={AccountIcon}
          label="Account"
          onPress={() => router.push('/account/edit-profile')}
        />
        <SettingsItem
          icon={PrivSecuIcon}
          label="Privacy & Security"
          onPress={() => router.push('/security' as never)}
          isLast
        />
      </View>

      <View style={[styles.section, styles.sectionSpaced]}>
        <View style={[styles.settingsItem, styles.settingsItemLast]}>
          <Image source={NotifIcon} style={styles.itemIcon} contentFit="contain" />
          <Text style={styles.itemLabel}>Push Notifications</Text>
          <GradientToggle
            value={pushNotificationsEnabled}
            onToggle={handleTogglePushNotifications}
          />
        </View>
      </View>

      <View style={[styles.section, styles.sectionSpaced]}>
        <SettingsItem
          icon={DeleteAccIcon}
          label="Delete Account"
          labelColor={RED}
          onPress={() => router.push('/account/delete-account')}
        />
        <SettingsItem
          icon={LogoutIcon}
          label="Logout"
          showChevron={false}
          onPress={() => setLogoutModalVisible(true)}
          isLast
        />
      </View>

      <ActionFeedbackModal
        visible={logoutModalVisible}
        kind="success"
        title="Are you sure?"
        message="Do you really want to log out from your account?"
        customIconSource={QuestionIcon}
        titleColor="#023859"
        showCancelButton
        cancelLabel="No"
        confirmLabel="Yes"
        confirmButtonColor={PRIMARY_BLUE}
        confirmButtonBorderRadius={16}
        onClose={() => setLogoutModalVisible(false)}
        onCancel={() => setLogoutModalVisible(false)}
        onConfirm={() => {
          setLogoutModalVisible(false);
          router.replace('/auth/landing');
        }}
      />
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
  section: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  sectionSpaced: {
    marginTop: 16,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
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
  toggleTouch: {
    padding: 2,
  },
  toggleTrack: {
    width: 50,
    height: 28,
    borderRadius: 14,
    paddingHorizontal: 2,
    alignItems: 'center',
    flexDirection: 'row',
  },
  toggleTrackOn: {
    justifyContent: 'flex-end',
  },
  toggleTrackOff: {
    justifyContent: 'flex-start',
    backgroundColor: '#E5E7EB',
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
