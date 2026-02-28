import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

import {
  COLOR_TEXT_INVERSE,
  FONT_BOLD,
  GRADIENT_BRAND_HORIZONTAL,
} from '@/constants/tokens';

interface AuthPrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

export function AuthPrimaryButton({ label, onPress, disabled = false }: AuthPrimaryButtonProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} disabled={disabled}>
      <LinearGradient
        colors={GRADIENT_BRAND_HORIZONTAL}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.button, disabled && styles.disabled]}
      >
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  disabled: {
    opacity: 1,
  },
  label: {
    color: COLOR_TEXT_INVERSE,
    fontSize: 13,
    fontFamily: FONT_BOLD,
  },
});
