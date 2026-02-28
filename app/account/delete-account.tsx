import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { FONT_BOLD, FONT_MEDIUM, RED } from '../../constants/tokens';
import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';

const PLACEHOLDER_GRAY = '#AAAAAA';
const TEXT_ACTIVE = '#212121';
const DeleteAccountIcon = require('../../assets/images/Delacc_icon.svg');
const RedAttentionIcon = require('../../assets/images/REDattention_icon.svg');

export default function DeleteAccountScreen() {
  const [password, setPassword] = useState('');
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);

  const canConfirm = useMemo(() => password.trim().length > 0, [password]);

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Your account deletion request has been submitted.',
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const openDeleteConfirmation = () => {
    setConfirmModalVisible(true);
  };

  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout
        contentPaddingTop={24}
        contentPaddingHorizontal={20}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.container}
        >
          <View style={styles.pageHeaderRow}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.pageBackButton}
              hitSlop={8}
            >
              <MaterialCommunityIcons name="chevron-left" size={28} color="#26658C" />
            </TouchableOpacity>
            <Text style={styles.pageTitle}>Delete Account</Text>
            <View style={styles.pageHeaderSpacer} />
          </View>
          <Image source={DeleteAccountIcon} style={styles.deleteAccountIcon} contentFit="contain" />

          <Text style={styles.warningTitle}>Confirm account deletion</Text>
          <Text style={styles.warningText}>
            For security purposes, please enter your password to confirm.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrap}>
              <MaterialCommunityIcons
                name="lock-outline"
                size={20}
                color={PLACEHOLDER_GRAY}
                style={styles.inputIcon}
              />
              <TextInput
                value={password}
                onChangeText={setPassword}
                style={[styles.input, { color: TEXT_ACTIVE }]}
                placeholder="Enter your password"
                placeholderTextColor={PLACEHOLDER_GRAY}
                secureTextEntry
              />
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.deleteButton,
              !canConfirm && styles.deleteButtonDisabled,
            ]}
            activeOpacity={0.8}
            disabled={!canConfirm}
            onPress={openDeleteConfirmation}
          >
            <Text style={styles.deleteButtonText}>Delete Account</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </ParallaxPageLayout>

      <Modal
        visible={confirmModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setConfirmModalVisible(false)}
              hitSlop={8}
            >
              <MaterialCommunityIcons name="close" size={22} color="#B0B0B0" />
            </TouchableOpacity>

            <Image source={RedAttentionIcon} style={styles.modalIcon} contentFit="contain" />
            <Text style={styles.modalTitle}>Are you sure?</Text>
            <Text style={styles.modalText}>
              This action will permanently delete your account and cannot be undone.
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.noButton}
                onPress={() => setConfirmModalVisible(false)}
              >
                <Text style={styles.noButtonText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.yesButton}
                onPress={() => {
                  setConfirmModalVisible(false);
                  handleDeleteAccount();
                }}
              >
                <Text style={styles.yesButtonText}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  pageHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  pageBackButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    flex: 1,
    fontSize: 20,
    color: '#26658C',
    fontFamily: FONT_BOLD,
    textAlign: 'center',
  },
  pageHeaderSpacer: {
    width: 40,
  },
  deleteAccountIcon: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 14,
  },
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 24,
  },
  warningTitle: {
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: '#212121',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 20,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontFamily: FONT_MEDIUM,
    color: '#26658C',
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: 'white',
  },
  inputIcon: {
    marginLeft: 14,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  deleteButton: {
    marginTop: 12,
    backgroundColor: RED,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },

  deleteButtonDisabled: {
    opacity: 0.7,
  },
  deleteButtonText: {
    fontSize: 15,
    color: 'white',
    fontFamily: FONT_BOLD,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
    alignItems: 'center',
  },
  modalClose: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 2,
  },
  modalIcon: {
    width: 120,
    height: 120,
    marginTop: 6,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 23,
    fontFamily: FONT_BOLD,
    color: '#DD0F00',
    marginBottom: 6,
  },
  modalText: {
    marginTop: 2,
    fontSize: 13,
    color: '#4B5563',
    fontFamily: FONT_MEDIUM,
    lineHeight: 18,
    textAlign: 'center',
  },
  modalActions: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
    marginTop: 14,
  },
  noButton: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  noButtonText: {
    color: '#6B7280',
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
  yesButton: {
    width: '48%',
    borderRadius: 16,
    backgroundColor: RED,
    paddingVertical: 12,
    alignItems: 'center',
  },
  yesButtonText: {
    color: 'white',
    fontFamily: FONT_BOLD,
    fontSize: 13,
  },
});
