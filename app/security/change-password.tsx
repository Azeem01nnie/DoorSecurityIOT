import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';
import { ActionFeedbackModal } from '../../components/shared/ActionFeedbackModal';
import { OtpVerificationModal } from '../../components/shared/OtpVerificationModal';
import { FONT_BOLD, FONT_MEDIUM, PRIMARY_BLUE } from '../../constants/tokens';
import { requestOtpByEmail, verifyOtpCode } from '../../services/authMockService';

const PLACEHOLDER_GRAY = '#AAAAAA';
const TEXT_ACTIVE = '#212121';
const ChangePassIcon = require('../../assets/images/changepass_icon.svg');
type OtpFeedbackType = 'success' | 'invalid' | 'connectivity';

export default function ChangePasswordScreen() {
  const formMinHeight = Math.round(Dimensions.get('window').height * 1.2);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [currentPasswordError, setCurrentPasswordError] = useState('');
  const [newPasswordError, setNewPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [otpFeedbackVisible, setOtpFeedbackVisible] = useState(false);
  const [otpFeedbackType, setOtpFeedbackType] = useState<OtpFeedbackType>('success');

  const validatePasswordForm = () => {
    let isValid = true;
    setCurrentPasswordError('');
    setNewPasswordError('');
    setConfirmPasswordError('');

    if (!currentPassword.trim()) {
      setCurrentPasswordError('Current password is required.');
      isValid = false;
    }

    if (!newPassword.trim()) {
      setNewPasswordError('New password is required.');
      isValid = false;
    } else if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(newPassword)) {
      setNewPasswordError(
        'Password must be at least 8 characters and include uppercase, lowercase, number, and special character (!@#$%^&*).'
      );
      isValid = false;
    } else if (newPassword === currentPassword) {
      setNewPasswordError('New password must be different from current password.');
      isValid = false;
    }

    if (!confirmPassword.trim()) {
      setConfirmPasswordError('Please confirm your new password.');
      isValid = false;
    } else if (confirmPassword !== newPassword) {
      setConfirmPasswordError('Passwords do not match.');
      isValid = false;
    }

    return isValid;
  };

  const startOtpFlow = async () => {
    if (!validatePasswordForm()) {
      return;
    }

    const requestResult = await requestOtpByEmail();
    if (requestResult === 'connectivity') {
      setOtpFeedbackType('connectivity');
      setOtpFeedbackVisible(true);
      return;
    }
    setOtpModalVisible(true);
  };

  const verifyOtp = async (otp: string) => {
    setOtpModalVisible(false);
    const result = await verifyOtpCode(otp);
    if (result === 'connectivity') {
      setOtpFeedbackType('connectivity');
      setOtpFeedbackVisible(true);
      return;
    }
    if (result === 'incorrect') {
      setOtpFeedbackType('invalid');
      setOtpFeedbackVisible(true);
      return;
    }
    setOtpFeedbackType('success');
    setOtpFeedbackVisible(true);
  };

  const resendOtp = async () => {
    const requestResult = await requestOtpByEmail();
    if (requestResult === 'connectivity') {
      setOtpFeedbackType('connectivity');
      setOtpFeedbackVisible(true);
      return;
    }
  };

  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout contentPaddingTop={24} contentPaddingHorizontal={20}>
        <View style={[styles.formContent, { minHeight: formMinHeight }]}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
              hitSlop={8}
            >
              <MaterialCommunityIcons name="chevron-left" size={28} color="#26658C" />
            </TouchableOpacity>
            <Text style={styles.title}>Change Password</Text>
            <View style={styles.headerSpacer} />
          </View>
          <Image source={ChangePassIcon} style={styles.changePassIcon} contentFit="contain" />

          <Text style={styles.info}>
            Add your current and new password.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Current Password</Text>
            <View style={styles.inputWithToggle}>
              <TextInput
                style={styles.inputField}
                value={currentPassword}
                onChangeText={(value) => {
                  setCurrentPassword(value);
                  if (currentPasswordError) setCurrentPasswordError('');
                }}
                placeholder="Enter current password"
                placeholderTextColor={PLACEHOLDER_GRAY}
                secureTextEntry={!showCurrentPassword}
              />
              <TouchableOpacity
                onPress={() => setShowCurrentPassword((prev) => !prev)}
                style={styles.toggleButton}
                hitSlop={8}
              >
                <MaterialCommunityIcons
                  name={showCurrentPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={PLACEHOLDER_GRAY}
                />
              </TouchableOpacity>
            </View>
            {currentPasswordError ? (
              <Text style={styles.errorText}>{currentPasswordError}</Text>
            ) : null}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>New Password</Text>
            <View style={styles.inputWithToggle}>
              <TextInput
                style={styles.inputField}
                value={newPassword}
                onChangeText={(value) => {
                  setNewPassword(value);
                  if (newPasswordError) setNewPasswordError('');
                }}
                placeholder="At least 8 characters"
                placeholderTextColor={PLACEHOLDER_GRAY}
                secureTextEntry={!showNewPassword}
              />
              <TouchableOpacity
                onPress={() => setShowNewPassword((prev) => !prev)}
                style={styles.toggleButton}
                hitSlop={8}
              >
                <MaterialCommunityIcons
                  name={showNewPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={PLACEHOLDER_GRAY}
                />
              </TouchableOpacity>
            </View>
            {newPasswordError ? (
              <Text style={styles.errorText}>{newPasswordError}</Text>
            ) : null}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputWithToggle}>
              <TextInput
                style={styles.inputField}
                value={confirmPassword}
                onChangeText={(value) => {
                  setConfirmPassword(value);
                  if (confirmPasswordError) setConfirmPasswordError('');
                }}
                placeholder="Re-enter new password"
                placeholderTextColor={PLACEHOLDER_GRAY}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword((prev) => !prev)}
                style={styles.toggleButton}
                hitSlop={8}
              >
                <MaterialCommunityIcons
                  name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={PLACEHOLDER_GRAY}
                />
              </TouchableOpacity>
            </View>
            {confirmPasswordError ? (
              <Text style={styles.errorText}>{confirmPasswordError}</Text>
            ) : null}
          </View>

          <TouchableOpacity
            style={[
              styles.primaryButton,
              (!currentPassword || !newPassword || !confirmPassword) && styles.primaryButtonDisabled,
            ]}
            onPress={startOtpFlow}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ParallaxPageLayout>

      <OtpVerificationModal
        visible={otpModalVisible}
        onClose={() => setOtpModalVisible(false)}
        onVerify={verifyOtp}
        onResend={resendOtp}
      />

      <ActionFeedbackModal
        visible={otpFeedbackVisible}
        kind={otpFeedbackType === 'success' ? 'success' : 'error'}
        title={otpFeedbackType === 'success' ? 'Success!' : 'Uh oh!'}
        message={
          otpFeedbackType === 'success'
            ? 'Password changed successfully.'
            : otpFeedbackType === 'invalid'
              ? 'Invalid code.'
              : 'Connectivity issue. Please check your connection and try again.'
        }
        onClose={() => setOtpFeedbackVisible(false)}
        onConfirm={() => {
          setOtpFeedbackVisible(false);
          if (otpFeedbackType === 'success') {
            router.back();
          }
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  formContent: {
    justifyContent: 'flex-start',
  },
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
  changePassIcon: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 14,
  },
  info: {
    fontSize: 13,
    fontFamily: FONT_MEDIUM,
    color: '#4B5563',
    lineHeight: 19,
    marginBottom: 18,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontFamily: FONT_MEDIUM,
    color: PRIMARY_BLUE,
    marginBottom: 6,
  },
  inputWithToggle: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
  },
  inputField: {
    flex: 1,
    height: 48,
    paddingHorizontal: 14,
    paddingVertical: 0,
    color: TEXT_ACTIVE,
    fontFamily: FONT_MEDIUM,
    fontSize: 14,
  },
  toggleButton: {
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: '#DD0F00',
  },
  primaryButton: {
    marginTop: 10,
    backgroundColor: PRIMARY_BLUE,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.8,
  },
  primaryButtonText: {
    color: 'white',
    fontFamily: FONT_BOLD,
    fontSize: 14,
  },
});
