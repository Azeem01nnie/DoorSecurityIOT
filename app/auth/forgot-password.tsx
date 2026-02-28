import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthInput } from '@/components/auth/AuthInput';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { AuthPrimaryButton } from '@/components/auth/AuthPrimaryButton';
import { COLOR_DANGER, FONT_MEDIUM } from '@/constants/tokens';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const canSubmit = useMemo(() => email.trim().length > 0, [email]);

  const handleContinue = () => {
    setError('');
    const trimmed = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    router.push({ pathname: '/auth/verify-otp', params: { email: trimmed, mode: 'reset' } });
  };

  return (
    <AuthLayout title="Forgot Password" subtitle="Enter your email to receive a 6-digit code.">
      <AuthInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email Address"
        icon="email-outline"
        keyboardType="email-address"
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <AuthPrimaryButton label="Continue" onPress={handleContinue} disabled={!canSubmit} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  errorText: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: COLOR_DANGER,
    marginTop: -4,
  },
});
