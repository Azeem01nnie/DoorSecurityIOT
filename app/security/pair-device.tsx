import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { OtpBoxesInput } from '../../components/auth/OtpBoxesInput';
import { ActionFeedbackModal } from '../../components/shared/ActionFeedbackModal';
import { FONT_BOLD, FONT_MEDIUM, PRIMARY_BLUE } from '../../constants/tokens';
import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';
import { pairDeviceByCode } from '../../services/pairDeviceMockService';

const PairIcon = require('../../assets/images/Pair_icon.svg');

type FeedbackType = 'success' | 'incorrect' | 'connectionFailed';

export default function PairDeviceScreen() {
  const [deviceCode, setDeviceCode] = useState('');
  const [scanModalVisible, setScanModalVisible] = useState(false);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [feedbackVisible, setFeedbackVisible] = useState(false);
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('success');

  const parseCodeFromScan = (raw: string) => {
    const trimmed = raw.trim();
    if (/^\d{6}$/.test(trimmed)) return trimmed;
    const digits = trimmed.match(/\d{6}/);
    return digits ? digits[0] : '';
  };

  const handleOpenScanner = async () => {
    if (!cameraPermission?.granted) {
      const permission = await requestCameraPermission();
      if (!permission.granted) {
        setFeedbackType('connectionFailed');
        setFeedbackVisible(true);
        return;
      }
    }
    setScanModalVisible(true);
  };

  const handleScanned = ({ data }: { data: string }) => {
    const parsedCode = parseCodeFromScan(data);
    if (!parsedCode) {
      setFeedbackType('incorrect');
      setFeedbackVisible(true);
      return;
    }
    setDeviceCode(parsedCode);
    setScanModalVisible(false);
  };

  const handlePairDevice = () => {
    void pairDeviceByCode(deviceCode).then((result) => {
      setFeedbackType(result === 'connectivity' ? 'connectionFailed' : result);
      setFeedbackVisible(true);
    });
  };

  const isSuccessFeedback = feedbackType === 'success';

  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout contentPaddingTop={24} contentPaddingHorizontal={20}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            hitSlop={8}
          >
            <MaterialCommunityIcons name="chevron-left" size={28} color="#26658C" />
          </TouchableOpacity>
          <Text style={styles.title}>Pair Device</Text>
          <View style={styles.headerSpacer} />
        </View>
        <Image source={PairIcon} style={styles.pairIcon} contentFit="contain" />

        <Text style={styles.info}>
          To connect your smart door device to your account, enter the device code or scan the QR code on your device.
        </Text>
        <Text style={styles.tip}>
          Tip: Make sure the device is powered on and nearby.
        </Text>

        <View style={styles.field}>
          <Text style={styles.label}>Device Code</Text>
          <OtpBoxesInput value={deviceCode} onChange={setDeviceCode} />
        </View>

        <TouchableOpacity style={styles.secondaryButton} onPress={handleOpenScanner} activeOpacity={0.8}>
          <MaterialCommunityIcons name="qrcode-scan" size={18} color={PRIMARY_BLUE} />
          <Text style={styles.secondaryButtonText}>Scan QR Code</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.primaryButton, deviceCode.length !== 6 && styles.primaryButtonDisabled]}
          onPress={handlePairDevice}
          activeOpacity={0.8}
          disabled={deviceCode.length !== 6}
        >
          <Text style={styles.primaryButtonText}>Pair Device</Text>
        </TouchableOpacity>
      </ParallaxPageLayout>

      <Modal
        visible={scanModalVisible}
        animationType="slide"
        onRequestClose={() => setScanModalVisible(false)}
      >
        <View style={styles.scannerContainer}>
          <CameraView
            style={styles.cameraView}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onBarcodeScanned={handleScanned}
          />
          <View style={styles.scannerOverlay}>
            <Text style={styles.scannerTitle}>Scan Device QR Code</Text>
            <Text style={styles.scannerSubtitle}>
              Position the QR inside the camera frame.
            </Text>
            <TouchableOpacity
              style={styles.scannerCloseButton}
              onPress={() => setScanModalVisible(false)}
            >
              <Text style={styles.scannerCloseText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <ActionFeedbackModal
        visible={feedbackVisible}
        kind={feedbackType === 'success' ? 'success' : 'error'}
        title={feedbackType === 'success' ? 'Success!' : 'Uh oh!'}
        message={
          feedbackType === 'success'
            ? 'You will now receive alerts from this device.'
            : feedbackType === 'incorrect'
              ? 'Incorrect device code.'
              : 'Connectivity issue. Please check your connection and try again.'
        }
        onClose={() => setFeedbackVisible(false)}
        onConfirm={() => {
          setFeedbackVisible(false);
          if (isSuccessFeedback) {
            router.back();
          }
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: '#26658C',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  pairIcon: {
    width: 150,
    height: 150,
    alignSelf: 'center',
    marginBottom: 14,
  },
  info: {
    fontSize: 13,
    fontFamily: FONT_MEDIUM,
    color: '#4B5563',
    lineHeight: 19,
    marginBottom: 8,
  },
  tip: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: '#6B7280',
    marginBottom: 16,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    fontFamily: FONT_MEDIUM,
    color: PRIMARY_BLUE,
    marginBottom: 6,
  },
  secondaryButton: {
    flexDirection: 'row',
    gap: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    marginBottom: 10,
  },
  secondaryButtonText: {
    color: PRIMARY_BLUE,
    fontFamily: FONT_MEDIUM,
    fontSize: 14,
  },
  primaryButton: {
    marginTop: 6,
    backgroundColor: PRIMARY_BLUE,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: 'white',
    fontFamily: FONT_BOLD,
    fontSize: 14,
  },
  scannerContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  cameraView: {
    flex: 1,
  },
  scannerOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  scannerTitle: {
    color: 'white',
    fontFamily: FONT_BOLD,
    fontSize: 18,
    marginBottom: 6,
  },
  scannerSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontFamily: FONT_MEDIUM,
    fontSize: 13,
    marginBottom: 14,
  },
  scannerCloseButton: {
    borderRadius: 10,
    backgroundColor: 'white',
    alignItems: 'center',
    paddingVertical: 10,
  },
  scannerCloseText: {
    color: '#212121',
    fontFamily: FONT_MEDIUM,
    fontSize: 14,
  },
});
