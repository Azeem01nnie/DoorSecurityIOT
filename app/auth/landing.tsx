import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  HEADER_GRADIENT_END,
  HEADER_GRADIENT_START,
} from '@/constants/tokens';

const LogoDark = require('../../assets/images/Logo_dark.svg');
const SPLASH_MS = 1200;

export default function AuthLandingScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/auth/login');
    }, SPLASH_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={[HEADER_GRADIENT_START, HEADER_GRADIENT_END]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.logoWrap}>
        <Image source={LogoDark} style={styles.logo} contentFit="contain" />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 110,
    height: 110,
  },
});
