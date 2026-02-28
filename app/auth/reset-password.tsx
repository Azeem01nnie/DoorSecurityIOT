import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { AuthInput } from '@/components/auth/AuthInput';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { AuthPrimaryButton } from '@/components/auth/AuthPrimaryButton';
import { COLOR_DANGER, FONT_MEDIUM } from '@/constants/tokens';

export default function ResetPasswordScreen() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const canSubmit = useMemo(
    () => newPassword.trim().length > 0 && confirmPassword.trim().length > 0,
    [newPassword, confirmPassword]
  );

  const handleSave = () => {
    setError('');
    if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(newPassword)) {
      setError('Password must be at least 8 characters and include uppercase, lowercase, number, and special character.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    router.replace('/auth/login');
  };

  return (
    <AuthLayout title="Set New Password" subtitle="Create a new secure password.">
      <AuthInput
        value={newPassword}
        onChangeText={setNewPassword}
        placeholder="New Password"
        icon="lock-outline"
        secureTextEntry
      />
      <AuthInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirm Password"
        icon="lock-check-outline"
        secureTextEntry
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <AuthPrimaryButton label="Save Password" onPress={handleSave} disabled={!canSubmit} />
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
