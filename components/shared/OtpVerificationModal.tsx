import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRef, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { FONT_BOLD, FONT_MEDIUM, PRIMARY_BLUE } from '../../constants/tokens';

const TEXT_ACTIVE = '#212121';
const OtpSentIcon = require('../../assets/images/OTPsent_icon.svg');

interface OtpVerificationModalProps {
  visible: boolean;
  title?: string;
  onClose: () => void;
  onVerify: (otp: string) => void;
  onResend?: () => void;
}

export function OtpVerificationModal({
  visible,
  title = 'OTP Verification',
  onClose,
  onVerify,
  onResend,
}: OtpVerificationModalProps) {
  const [otp, setOtp] = useState('');
  const inputRef = useRef<TextInput>(null);

  const handleClose = () => {
    setOtp('');
    onClose();
  };

  const handleVerify = () => {
    onVerify(otp);
  };

  const focusOtpInput = () => {
    inputRef.current?.focus();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={handleClose}
      >
        <TouchableOpacity activeOpacity={1} onPress={() => {}} style={styles.card}>
          <TouchableOpacity style={styles.closeButton} onPress={handleClose} hitSlop={8}>
            <MaterialCommunityIcons name="close" size={24} color="#B0B0B0" />
          </TouchableOpacity>

          <Image source={OtpSentIcon} style={styles.icon} contentFit="contain" />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>
            Enter the 6-Digit Verification Code sent to your verified email address for confirmation.
          </Text>

          <TouchableOpacity activeOpacity={1} onPress={focusOtpInput} style={styles.otpBoxesRow}>
            {Array.from({ length: 6 }).map((_, idx) => (
              <View key={idx} style={styles.otpBox}>
                <Text style={styles.otpDigit}>{otp[idx] ?? ''}</Text>
              </View>
            ))}
          </TouchableOpacity>
          <TextInput
            ref={inputRef}
            value={otp}
            onChangeText={(text) => setOtp(text.replace(/[^0-9]/g, '').slice(0, 6))}
            keyboardType="number-pad"
            maxLength={6}
            style={styles.hiddenOtpInput}
          />

          <View style={styles.actions}>
            <TouchableOpacity onPress={onResend} style={styles.secondaryButton}>
              <Text style={styles.secondaryText}>Resend</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleVerify}
              disabled={otp.length !== 6}
              style={[styles.primaryButton, otp.length !== 6 && styles.primaryButtonDisabled]}
            >
              <Text style={styles.primaryText}>OK</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 20,
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 18,
    right: 18,
    zIndex: 2,
  },
  icon: {
    width: 140,
    height: 140,
    marginTop: 10,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontFamily: FONT_BOLD,
    color: '#023859',
    marginBottom: 10,
  },
  message: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: '#2A2A2A',
    lineHeight: 20,
    marginBottom: 16,
    textAlign: 'center',
  },
  otpBoxesRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    marginBottom: 18,
  },
  otpBox: {
    flex: 1,
    maxWidth: 44,
    height: 45,
    marginHorizontal: 3,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  otpDigit: {
    fontSize: 20,
    color: TEXT_ACTIVE,
    fontFamily: FONT_BOLD,
  },
  hiddenOtpInput: {
    position: 'absolute',
    opacity: 0,
    left: -9999,
    top: -9999,
    width: 0,
    height: 0,
  },
  actions: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
  },
  secondaryButton: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  secondaryText: {
    color: '#A3A3A3',
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
  primaryButton: {
    width: '48%',
    borderRadius: 16,
    backgroundColor: PRIMARY_BLUE,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryText: {
    color: 'white',
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
});
