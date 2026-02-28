import { Image } from 'expo-image';
import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';

import {
  COLOR_SURFACE,
  COLOR_TEXT_MUTED,
  COLOR_TEXT_PRIMARY,
  FONT_BOLD,
  FONT_MEDIUM,
} from '@/constants/tokens';

const LogoLight = require('../../assets/images/Logo_light.svg');

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.logoWrap}>
        <Image source={LogoLight} style={styles.logo} contentFit="contain" />
      </View>

      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

      <View style={styles.formWrap}>{children}</View>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLOR_SURFACE,
    paddingHorizontal: 28,
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontSize: 30,
    fontFamily: FONT_BOLD,
    color: COLOR_TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: FONT_MEDIUM,
    color: COLOR_TEXT_MUTED,
    textAlign: 'center',
    marginBottom: 18,
  },
  formWrap: {
    gap: 12,
  },
  footer: {
    marginTop: 14,
    alignItems: 'center',
  },
});
