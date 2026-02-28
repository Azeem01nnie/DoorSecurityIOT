import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { AuthLayout } from '@/components/auth/AuthLayout';
import { AuthPrimaryButton } from '@/components/auth/AuthPrimaryButton';
import { OtpBoxesInput } from '@/components/auth/OtpBoxesInput';
import { ActionFeedbackModal } from '@/components/shared/ActionFeedbackModal';
import {
  COLOR_TEXT_MUTED,
  FONT_BOLD,
  FONT_MEDIUM,
  PRIMARY_BLUE,
} from '@/constants/tokens';
import { verifyOtpCode } from '@/services/authMockService';

type OtpFeedbackType = 'success' | 'incorrect' | 'connectivity';

export default function VerifyOtpScreen() {
  const params = useLocalSearchParams<{ email?: string; mode?: 'register' | 'reset' }>();
  const [otp, setOtp] = useState('');
  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [feedbackType, setFeedbackType] = useState<OtpFeedbackType>('success');
  const canSubmit = useMemo(() => otp.length === 6, [otp]);

  const handleDone = () => {
    void verifyOtpCode(otp).then((result) => {
      setFeedbackType(result);
      setFeedbackVisible(true);
    });
  };

  return (
    <AuthLayout
      title="Confirm Email Address"
      subtitle={`We sent a verification code to ${params.email ?? 'your email address'}`}
    >
      <OtpBoxesInput value={otp} onChange={setOtp} />
      <AuthPrimaryButton label="Done" onPress={handleDone} disabled={!canSubmit} />
      <View style={styles.resendRow}>
        <Text style={styles.resendText}>Didn&apos;t receive code? </Text>
        <TouchableOpacity onPress={() => setOtp('')}>
          <Text style={styles.resendAction}>Resend code</Text>
        </TouchableOpacity>
      </View>

      <ActionFeedbackModal
        visible={feedbackVisible}
        kind={feedbackType === 'success' ? 'success' : 'error'}
        title={feedbackType === 'success' ? 'Success!' : 'Uh oh!'}
        message={
          feedbackType === 'success'
            ? params.mode === 'register'
              ? 'Account created successfully.'
              : 'Code verified successfully.'
            : feedbackType === 'incorrect'
              ? 'Incorrect verification code.'
              : 'Connectivity issue. Please check your connection and try again.'
        }
        onClose={() => setFeedbackVisible(false)}
        onConfirm={() => {
          setFeedbackVisible(false);
          if (feedbackType !== 'success') return;
          if (params.mode === 'register') {
            router.replace('/auth/login');
            return;
          }
          router.replace('/auth/reset-password');
        }}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  resendRow: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  resendText: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: COLOR_TEXT_MUTED,
  },
  resendAction: {
    fontSize: 12,
    fontFamily: FONT_BOLD,
    color: PRIMARY_BLUE,
  },
});
