import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { AuthInput } from '@/components/auth/AuthInput';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { AuthPrimaryButton } from '@/components/auth/AuthPrimaryButton';
import {
  COLOR_BORDER_DEFAULT,
  COLOR_DANGER,
  COLOR_SURFACE,
  COLOR_TEXT_MUTED,
  COLOR_TEXT_PLACEHOLDER,
  FONT_BOLD,
  FONT_MEDIUM,
  PRIMARY_BLUE,
} from '@/constants/tokens';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const canSubmit = useMemo(
    () => email.trim().length > 0 && password.trim().length > 0,
    [email, password]
  );

  const handleLogin = () => {
    setError('');
    const emailTrim = email.trim().toLowerCase();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    router.replace('/(tabs)');
  };

  return (
    <AuthLayout title="Login" subtitle="Sign in to continue">
      <AuthInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email Address"
        icon="email-outline"
        keyboardType="email-address"
      />
      <AuthInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        icon="lock-outline"
        secureTextEntry
      />

      <TouchableOpacity style={styles.forgotWrap} onPress={() => router.push('/auth/forgot-password')}>
        <Text style={styles.forgotText}>Forgot password?</Text>
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <AuthPrimaryButton label="Login" onPress={handleLogin} disabled={!canSubmit} />

      <View style={styles.authSwapRow}>
        <Text style={styles.swapText}>Don&apos;t have an account? </Text>
        <Link href="/auth/register" asChild>
          <TouchableOpacity>
            <Text style={styles.swapAction}>Register</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.socialWrap}>
        <Text style={styles.socialText}>or sign in with</Text>
        <TouchableOpacity style={styles.googleButton} activeOpacity={0.8}>
          <MaterialCommunityIcons name="google" size={20} color={PRIMARY_BLUE} />
        </TouchableOpacity>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  forgotWrap: {
    alignItems: 'flex-end',
    marginTop: -4,
  },
  forgotText: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: PRIMARY_BLUE,
  },
  errorText: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: COLOR_DANGER,
    marginTop: -4,
  },
  authSwapRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  swapText: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: COLOR_TEXT_MUTED,
  },
  swapAction: {
    fontSize: 12,
    fontFamily: FONT_BOLD,
    color: PRIMARY_BLUE,
  },
  socialWrap: {
    marginTop: 16,
    alignItems: 'center',
    gap: 10,
  },
  socialText: {
    fontSize: 11,
    fontFamily: FONT_MEDIUM,
    color: COLOR_TEXT_PLACEHOLDER,
  },
  googleButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLOR_BORDER_DEFAULT,
    backgroundColor: COLOR_SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
