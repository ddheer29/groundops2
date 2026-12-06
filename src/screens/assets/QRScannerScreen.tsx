import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../../components/common/AppText';
import AppButton from '../../components/common/AppButton';
import Icon from '../../components/common/Icon';
import AppModal from '../../components/common/AppModal';

const { width } = Dimensions.get('window');
const SCAN_BOX_SIZE = width * 0.72;

export const QRScannerScreen = () => {
  const { colors, borderRadius, spacing } = useTheme();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const [flashlightOn, setFlashlightOn] = useState(false);
  const [manualModalVisible, setManualModalVisible] = useState(false);
  const [manualId, setManualId] = useState('');
  const [scanning, setScanning] = useState(false);

  const handleSimulateScan = (assetId: string = 'EQ-HVAC-101') => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      navigation.replace('AssetDetailsScreen', { assetId });
    }, 700);
  };

  const handleManualSubmit = () => {
    if (!manualId.trim()) {
      Alert.alert('Required', 'Please enter an asset identifier.');
      return;
    }
    const clean = manualId.trim().toUpperCase();
    setManualModalVisible(false);
    navigation.replace('AssetDetailsScreen', { assetId: clean });
  };

  const handleInvalidScan = () => {
    Alert.alert(
      'Invalid QR Code',
      'The scanned QR code is not recognized as an authorized GroundOps asset tag. Please re-align or enter Asset ID manually.',
      [{ text: 'Dismiss', style: 'cancel' }]
    );
  };

  return (
    <View style={styles.container}>
      {/* Top Controls Overlay */}
      <View style={[styles.topBar, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
          style={styles.iconCircle}
        >
          <Icon name="x" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <AppText variant="h3" weight="700" style={{ color: '#FFFFFF' }}>
          Scan Equipment QR
        </AppText>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setFlashlightOn(!flashlightOn)}
          style={[
            styles.iconCircle,
            flashlightOn ? { backgroundColor: 'rgba(250, 204, 21, 0.4)' } : {},
          ]}
        >
          <Icon
            name={flashlightOn ? 'flashlight' : 'flashlight-off'}
            size={22}
            color={flashlightOn ? '#FACC15' : '#FFFFFF'}
          />
        </TouchableOpacity>
      </View>

      {/* Camera Viewfinder Mock */}
      <View style={styles.viewfinderContainer}>
        {/* Dark surrounding mask */}
        <View style={styles.maskRow} />

        <View style={styles.centerRow}>
          <View style={styles.maskCol} />

          {/* Viewfinder Target Box */}
          <View style={styles.targetBox}>
            {/* 4 Corners */}
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />

            {/* Scanning line indicator */}
            <View style={[styles.scanLine, { backgroundColor: '#38BDF8' }]} />

            <View style={styles.centerPrompt}>
              <Icon name="qr-code" size={44} color="rgba(255, 255, 255, 0.4)" />
              <AppText variant="caption" style={styles.boxText}>
                {scanning ? 'Decoding asset tag...' : 'Align QR code within frame'}
              </AppText>
            </View>
          </View>

          <View style={styles.maskCol} />
        </View>

        <View style={styles.maskRow} />
      </View>

      {/* Bottom Instructions & Actions */}
      <View style={[styles.bottomControls, { paddingBottom: insets.bottom + 20 }]}>
        <AppText variant="bodySmall" align="center" style={styles.instructionText}>
          Position the camera over the GroundOps metallic QR tag on the equipment chassis.
        </AppText>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => handleSimulateScan('EQ-HVAC-101')}
            style={styles.pillButton}
          >
            <Icon name="check" size={16} color="#FFFFFF" />
            <AppText variant="caption" weight="700" style={{ color: '#FFFFFF', marginLeft: 6 }}>
              Simulate Scan (A-102)
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handleInvalidScan}
            style={[styles.pillButton, { backgroundColor: 'rgba(220, 38, 38, 0.5)' }]}
          >
            <Icon name="alert-circle" size={16} color="#FFFFFF" />
            <AppText variant="caption" weight="700" style={{ color: '#FFFFFF', marginLeft: 6 }}>
              Simulate Invalid
            </AppText>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setManualModalVisible(true)}
          style={styles.manualEntryBtn}
        >
          <Icon name="edit-3" size={16} color="#38BDF8" />
          <AppText variant="bodyMedium" weight="700" style={{ color: '#38BDF8', marginLeft: 6 }}>
            Enter Asset ID Manually
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Manual Input Modal */}
      <AppModal
        visible={manualModalVisible}
        title="Enter Asset ID"
        onClose={() => setManualModalVisible(false)}
      >
        <AppText variant="bodySmall" color="secondary" style={{ marginBottom: spacing.md }}>
          Enter the asset tag printed on the equipment plate (e.g. EQ-HVAC-101, EQ-CHL-201).
        </AppText>

        <TextInput
          placeholder="e.g. EQ-HVAC-101"
          placeholderTextColor={colors.textTertiary}
          value={manualId}
          onChangeText={setManualId}
          autoCapitalize="characters"
          style={[
            styles.manualInput,
            {
              backgroundColor: colors.surfaceSubtle,
              color: colors.textPrimary,
              borderRadius: borderRadius.md,
              borderColor: colors.border,
            },
          ]}
        />

        <View style={styles.modalActions}>
          <AppButton
            title="Cancel"
            variant="outline"
            size="md"
            onPress={() => setManualModalVisible(false)}
            style={{ flex: 1, marginRight: 8 }}
          />
          <AppButton
            title="Search Asset"
            variant="primary"
            size="md"
            onPress={handleManualSubmit}
            style={{ flex: 1 }}
          />
        </View>
      </AppModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewfinderContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  maskRow: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  centerRow: {
    height: SCAN_BOX_SIZE,
    flexDirection: 'row',
  },
  maskCol: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  targetBox: {
    width: SCAN_BOX_SIZE,
    height: SCAN_BOX_SIZE,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: '#38BDF8',
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 8,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 8,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 8,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 8,
  },
  scanLine: {
    width: '90%',
    height: 2,
    shadowColor: '#38BDF8',
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  centerPrompt: {
    position: 'absolute',
    alignItems: 'center',
  },
  boxText: {
    color: '#E2E8F0',
    marginTop: 8,
    fontSize: 12,
  },
  bottomControls: {
    paddingHorizontal: 24,
    alignItems: 'center',
    zIndex: 10,
  },
  instructionText: {
    color: '#94A3B8',
    marginBottom: 16,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  pillButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginHorizontal: 6,
  },
  manualEntryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  manualInput: {
    height: 48,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
  },
});

export default QRScannerScreen;
