import { useRef } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import {
  COLOR_BORDER_MUTED,
  COLOR_SURFACE,
  COLOR_TEXT_PRIMARY,
  FONT_BOLD,
} from '@/constants/tokens';

interface OtpBoxesInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
}

export function OtpBoxesInput({ value, onChange, length = 6 }: OtpBoxesInputProps) {
  const inputRef = useRef<TextInput>(null);

  return (
    <>
      <TouchableOpacity style={styles.row} activeOpacity={1} onPress={() => inputRef.current?.focus()}>
        {Array.from({ length }).map((_, idx) => (
          <View key={idx} style={styles.box}>
            <Text style={styles.char}>{value[idx] ?? ''}</Text>
          </View>
        ))}
      </TouchableOpacity>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={(text) => onChange(text.replace(/[^0-9]/g, '').slice(0, length))}
        keyboardType="number-pad"
        maxLength={length}
        style={styles.hiddenInput}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  box: {
    width: 40,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLOR_BORDER_MUTED,
    backgroundColor: COLOR_SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  char: {
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: COLOR_TEXT_PRIMARY,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
});
