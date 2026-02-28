import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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

      <Modal
        visible={logoutModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setLogoutModalVisible(false)}
              hitSlop={8}
            >
              <MaterialCommunityIcons name="close" size={22} color="#B0B0B0" />
            </TouchableOpacity>

            <Image source={QuestionIcon} style={styles.modalIcon} contentFit="contain" />
            <Text style={styles.modalTitle}>Are you sure?</Text>
            <Text style={styles.modalText}>Do you really want to log out from your account?</Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.noButton}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={styles.noButtonText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.yesButton}
                onPress={() => {
                  setLogoutModalVisible(false);
                  router.replace('/auth/landing');
                }}
              >
                <Text style={styles.yesButtonText}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
    alignItems: 'center',
  },
  modalClose: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 2,
  },
  modalIcon: {
    width: 120,
    height: 120,
    marginTop: 6,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 23,
    fontFamily: FONT_BOLD,
    color: '#023859',
    marginBottom: 6,
  },
  modalText: {
    marginTop: 2,
    fontSize: 13,
    color: '#4B5563',
    fontFamily: FONT_MEDIUM,
    lineHeight: 18,
    textAlign: 'center',
  },
  modalActions: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
    marginTop: 14,
  },
  noButton: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  noButtonText: {
    color: '#6B7280',
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
  yesButton: {
    width: '48%',
    borderRadius: 16,
    backgroundColor: PRIMARY_BLUE,
    paddingVertical: 12,
    alignItems: 'center',
  },
  yesButtonText: {
    color: 'white',
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
});
