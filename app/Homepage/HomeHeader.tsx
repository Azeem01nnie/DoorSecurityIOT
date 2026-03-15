import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FONT_BOLD, FONT_REGULAR, GREEN } from '../../constants/tokens';
import { formatDate } from '../../utils/date';

const MIN_TOP_INSET = 44;

interface HomeHeaderProps {
  userName?: string;
  date: Date;
  profileImageUri?: string;
}

export function HomeHeader({
  userName = 'User',
  date,
  profileImageUri = 'https://i.pravatar.cc/100?u=user',
}: HomeHeaderProps) {
  const insets = useSafeAreaInsets();

  const paddingTop = Platform.OS === 'web' ? MIN_TOP_INSET : insets.top;

  return (
    <View style={[styles.safeArea, { paddingTop }]}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.greetingBlock}>
            <Text style={styles.greeting}>Hello, {userName}</Text>
            <Text style={styles.date}>{formatDate(date)}</Text>
          </View>
          <View style={styles.profileContainer}>
            <TouchableOpacity 
              style={styles.avatarWrapper}
              onPress={() => router.navigate('/(tabs)/settings')}
            >
              <Image source={profileImageUri} style={styles.avatar} />
              <View style={styles.onlineDot} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'transparent',
  },
  header: {
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greetingBlock: {
    flex: 1,
  },
  greeting: {
    fontSize: 22,
    fontFamily: FONT_BOLD,
    color: 'white',
  },
  date: {
    fontSize: 12,
    fontFamily: FONT_REGULAR,
    color: 'rgba(255,255,255,0.85)',
  },
  profileContainer: {
    marginLeft: 16,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: GREEN,
    borderWidth: 2,
    borderColor: 'white',
  },
});
