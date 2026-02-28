import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FONT_BOLD, FONT_MEDIUM, PRIMARY_BLUE } from '../../constants/tokens';
import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';

function SecurityItem({
  icon,
  title,
  description,
  onPress,
}: {
  icon: string;
  title: string;
  description: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.leftIconWrap}>
        <MaterialCommunityIcons name={icon as never} size={20} color={PRIMARY_BLUE} />
      </View>
      <View style={styles.itemTextWrap}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={styles.itemDescription}>{description}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={22} color="#9CA3AF" />
    </TouchableOpacity>
  );
}

export default function PrivacySecurityScreen() {
  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout contentPaddingTop={24} contentPaddingHorizontal={20}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            hitSlop={8}
          >
            <MaterialCommunityIcons name="chevron-left" size={28} color="#26658C" />
          </TouchableOpacity>
          <Text style={styles.title}>Privacy & Security</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.listCard}>
          <SecurityItem
            icon="lock-reset"
            title="Change Password"
            description="Update your password with OTP confirmation."
            onPress={() => router.push('/security/change-password')}
          />
          <View style={styles.divider} />
          <SecurityItem
            icon="link-variant-plus"
            title="Pair Device"
            description="Pair using device code or QR code with OTP."
            onPress={() => router.push('/security/pair-device')}
          />
        </View>
      </ParallaxPageLayout>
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
  title: {
    flex: 1,
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: '#26658C',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  listCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 12,
  },
  leftIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#D4E0E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemTextWrap: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 15,
    fontFamily: FONT_MEDIUM,
    color: '#212121',
  },
  itemDescription: {
    marginTop: 2,
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: '#6B7280',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 64,
  },
});
