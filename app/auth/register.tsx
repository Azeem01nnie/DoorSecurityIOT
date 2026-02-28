import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { AuthInput } from '@/components/auth/AuthInput';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { AuthPrimaryButton } from '@/components/auth/AuthPrimaryButton';
import {
  COLOR_BORDER_DEFAULT,
  COLOR_DANGER,
  COLOR_SURFACE,
  COLOR_TEXT_MUTED,
  COLOR_TEXT_PLACEHOLDER,
  COLOR_TEXT_PRIMARY,
  FONT_BOLD,
  FONT_MEDIUM,
  PRIMARY_BLUE,
} from '@/constants/tokens';

export default function RegisterScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const canSubmit = useMemo(
    () =>
      firstName.trim().length > 0 &&
      lastName.trim().length > 0 &&
      email.trim().length > 0 &&
      password.trim().length > 0 &&
      confirmPassword.trim().length > 0,
    [firstName, lastName, email, password, confirmPassword]
  );

  const handleRegister = () => {
    setError('');
    if (!firstName.trim() || !lastName.trim()) {
      setError('First name and last name are required.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim().toLowerCase());
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(password)) {
      setError('Password must be at least 8 characters and include uppercase, lowercase, number, and special character.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    router.push({ pathname: '/auth/verify-otp', params: { email: email.trim().toLowerCase(), mode: 'register' } });
  };

  return (
    <AuthLayout title="Create an Account">
      <View style={styles.nameRow}>
        <View style={styles.nameField}>
          <TextInput
            value={firstName}
            onChangeText={setFirstName}
            placeholder="First Name"
            placeholderTextColor={COLOR_TEXT_PLACEHOLDER}
            style={styles.nameInput}
          />
        </View>
        <View style={styles.nameField}>
          <TextInput
            value={lastName}
            onChangeText={setLastName}
            placeholder="Last Name"
            placeholderTextColor={COLOR_TEXT_PLACEHOLDER}
            style={styles.nameInput}
          />
        </View>
      </View>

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
      <AuthInput
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirm Password"
        icon="lock-check-outline"
        secureTextEntry
      />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <AuthPrimaryButton label="Sign up" onPress={handleRegister} disabled={!canSubmit} />

      <View style={styles.authSwapRow}>
        <Text style={styles.swapText}>Have an account? </Text>
        <Link href="/auth/login" asChild>
          <TouchableOpacity>
            <Text style={styles.swapAction}>Login</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.socialWrap}>
        <Text style={styles.socialText}>or sign up with</Text>
        <TouchableOpacity style={styles.googleButton} activeOpacity={0.8}>
          <MaterialCommunityIcons name="google" size={20} color={PRIMARY_BLUE} />
        </TouchableOpacity>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  nameRow: {
    flexDirection: 'row',
    gap: 10,
  },
  nameField: {
    flex: 1,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: COLOR_BORDER_DEFAULT,
    borderRadius: 12,
    height: 44,
    paddingHorizontal: 12,
    color: COLOR_TEXT_PRIMARY,
    fontFamily: FONT_MEDIUM,
    fontSize: 13,
    backgroundColor: COLOR_SURFACE,
  },
  errorText: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: COLOR_DANGER,
    marginTop: -2,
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
