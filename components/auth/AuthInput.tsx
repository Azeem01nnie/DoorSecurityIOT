import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import {
  COLOR_BORDER_DEFAULT,
  COLOR_TEXT_PLACEHOLDER,
  COLOR_TEXT_PRIMARY,
  FONT_MEDIUM,
} from '@/constants/tokens';

interface AuthInputProps {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'number-pad';
}

export function AuthInput({
  value,
  onChangeText,
  placeholder,
  icon,
  secureTextEntry = false,
  keyboardType = 'default',
}: AuthInputProps) {
  const [show, setShow] = useState(false);
  const isSecure = secureTextEntry && !show;

  return (
    <View style={styles.inputWrap}>
      <MaterialCommunityIcons
        name={icon}
        size={20}
        color={COLOR_TEXT_PLACEHOLDER}
        style={styles.leftIcon}
      />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLOR_TEXT_PLACEHOLDER}
        secureTextEntry={isSecure}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
      {secureTextEntry ? (
        <TouchableOpacity onPress={() => setShow((prev) => !prev)} style={styles.eyeButton} hitSlop={8}>
          <MaterialCommunityIcons
            name={show ? 'eye-outline' : 'eye-off-outline'}
            size={18}
            color={COLOR_TEXT_PLACEHOLDER}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrap: {
    borderWidth: 1,
    borderColor: COLOR_BORDER_DEFAULT,
    borderRadius: 10,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  leftIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: FONT_MEDIUM,
    fontSize: 13,
    color: COLOR_TEXT_PRIMARY,
  },
  eyeButton: {
    paddingHorizontal: 4,
    height: '100%',
    justifyContent: 'center',
  },
});
