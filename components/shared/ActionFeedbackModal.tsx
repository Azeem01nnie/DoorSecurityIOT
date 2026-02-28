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
  showCancelButton?: boolean;
  cancelLabel?: string;
  onCancel?: () => void;
  customIconSource?: any;
  titleColor?: string;
  confirmButtonColor?: string;
  confirmButtonBorderRadius?: number;
}

export function ActionFeedbackModal({
  visible,
  kind,
  title,
  message,
  onClose,
  onConfirm,
  confirmLabel = 'OK',
  showCancelButton = false,
  cancelLabel = 'Cancel',
  onCancel,
  customIconSource,
  titleColor,
  confirmButtonColor = PRIMARY_BLUE,
  confirmButtonBorderRadius = 20,
}: ActionFeedbackModalProps) {
  const handleCancel = onCancel ?? onClose;
  const resolvedIconSource =
    customIconSource ?? (kind === 'success' ? SuccessIcon : FailedIcon);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <TouchableOpacity style={styles.close} onPress={onClose} hitSlop={8}>
            <MaterialCommunityIcons name="close" size={22} color={COLOR_ICON_CLOSE} />
          </TouchableOpacity>

          <Image
            source={resolvedIconSource}
            style={styles.icon}
            contentFit="contain"
          />
          <Text style={[styles.title, titleColor ? { color: titleColor } : null]}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          {showCancelButton ? (
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Text style={styles.cancelButtonText}>{cancelLabel}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.confirmButton,
                  {
                    backgroundColor: confirmButtonColor,
                    borderRadius: confirmButtonBorderRadius,
                  },
                ]}
                onPress={onConfirm ?? onClose}
              >
                <Text style={styles.buttonText}>{confirmLabel}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[
                styles.button,
                {
                  backgroundColor: confirmButtonColor,
                  borderRadius: confirmButtonBorderRadius,
                },
              ]}
              onPress={onConfirm ?? onClose}
            >
              <Text style={styles.buttonText}>{confirmLabel}</Text>
            </TouchableOpacity>
          )}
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
  actionsRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
    marginTop: 14,
  },
  cancelButton: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: COLOR_SURFACE,
  },
  cancelButtonText: {
    color: '#6B7280',
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
  confirmButton: {
    width: '48%',
    paddingVertical: 12,
    alignItems: 'center',
  },
});
