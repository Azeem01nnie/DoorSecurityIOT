import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FONT_BOLD, FONT_MEDIUM, PRIMARY_BLUE } from '../../constants/tokens';

const DEFAULT_AVATAR = 'https://i.pravatar.cc/300?u=jane';
const MIN_TOP_INSET = 44;

interface EditProfileHeaderProps {
  userName?: string;
  userEmail?: string;
  profileImageUri?: string;
  showSavedCheck?: boolean;
  onCheckPress?: () => void;
}

export function EditProfileHeader({
  userName = 'Jane Doe',
  userEmail = 'janedoe@gmail.com',
  profileImageUri = DEFAULT_AVATAR,
  showSavedCheck = false,
  onCheckPress,
}: EditProfileHeaderProps) {
  const insets = useSafeAreaInsets();
  const paddingTop = Platform.OS === 'web' ? MIN_TOP_INSET : insets.top;

  return (
    <View style={[styles.container, { paddingTop }]}>
      <View style={styles.navRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          hitSlop={8}
        >
          <MaterialCommunityIcons name="chevron-left" size={28} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Account Information</Text>
        {showSavedCheck ? (
          <TouchableOpacity
            style={styles.checkWrap}
            onPress={onCheckPress}
            hitSlop={8}
          >
            <MaterialCommunityIcons name="check" size={24} color="white" />
          </TouchableOpacity>
        ) : (
          <View style={styles.spacer} />
        )}
      </View>
      <View style={styles.profileBlock}>
        <View style={styles.avatarWrapper}>
          <Image
            source={profileImageUri}
            style={styles.avatar}
            contentFit="cover"
          />
          <View style={styles.cameraButton}>
            <MaterialCommunityIcons name="camera" size={16} color="white" />
          </View>
        </View>
        <Text style={styles.userName}>{userName}</Text>
        <Text style={styles.userEmail}>{userEmail}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontFamily: FONT_BOLD,
    color: 'white',
    textAlign: 'center',
  },
  spacer: {
    width: 40,
  },
  checkWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileBlock: {
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '121E32',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: PRIMARY_BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 22,
    fontFamily: FONT_BOLD,
    color: 'white',
    marginTop: 12,
  },
  userEmail: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: 'rgba(255,255,255,0.9)',
  },
});
