import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import {
  COLOR_ICON_CLOSE,
  COLOR_OVERLAY_MODAL,
  COLOR_SURFACE,
  COLOR_TEXT_SECONDARY,
  COLOR_WHITE,
  FONT_BOLD,
  FONT_MEDIUM,
  HEADER_GRADIENT_START,
  PRIMARY_BLUE,
} from '@/constants/tokens';

const SuccessIcon = require('../../assets/images/Success_icon.svg');
const FailedIcon = require('../../assets/images/Failed_icon.svg');

interface ActionFeedbackModalProps {
  visible: boolean;
  kind: 'success' | 'error';
  title: string;
  message: string;
  onClose: () => void;
  onConfirm?: () => void;
  confirmLabel?: string;
}

export function ActionFeedbackModal({
  visible,
  kind,
  title,
  message,
  onClose,
  onConfirm,
  confirmLabel = 'OK',
}: ActionFeedbackModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <TouchableOpacity style={styles.close} onPress={onClose} hitSlop={8}>
            <MaterialCommunityIcons name="close" size={22} color={COLOR_ICON_CLOSE} />
          </TouchableOpacity>

          <Image
            source={kind === 'success' ? SuccessIcon : FailedIcon}
            style={styles.icon}
            contentFit="contain"
          />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity style={styles.button} onPress={onConfirm ?? onClose}>
            <Text style={styles.buttonText}>{confirmLabel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLOR_OVERLAY_MODAL,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: COLOR_SURFACE,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
    alignItems: 'center',
  },
  close: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 2,
  },
  icon: {
    width: 120,
    height: 120,
    marginTop: 6,
    marginBottom: 12,
  },
  title: {
    fontSize: 23,
    fontFamily: FONT_BOLD,
    color: HEADER_GRADIENT_START,
    marginBottom: 6,
  },
  message: {
    marginTop: 2,
    fontSize: 13,
    color: COLOR_TEXT_SECONDARY,
    fontFamily: FONT_MEDIUM,
    lineHeight: 18,
    textAlign: 'center',
  },
  button: {
    marginTop: 14,
    borderRadius: 20,
    backgroundColor: PRIMARY_BLUE,
    alignItems: 'center',
    paddingVertical: 11,
    minWidth: 140,
    paddingHorizontal: 20,
  },
  buttonText: {
    color: COLOR_WHITE,
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
});
