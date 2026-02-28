import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as React from 'react';
import { Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FONT_MEDIUM, FONT_SEMIBOLD, PRIMARY_BLUE } from '../../constants/tokens';

export type DatePickerMode = 'single' | 'range';

export interface DatePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (startDate: Date, endDate?: Date) => void;
  singleOnly?: boolean;
}

export function DatePickerModal({
  visible,
  onClose,
  onApply,
  singleOnly = false,
}: DatePickerModalProps) {
  const [mode, setMode] = React.useState<DatePickerMode>('single');
  const [startDate, setStartDate] = React.useState(() => new Date());
  const [endDate, setEndDate] = React.useState(() => new Date());

  const handleApply = () => {
    if (singleOnly || mode === 'single') {
      onApply(startDate, startDate);
    } else {
      const start = startDate < endDate ? startDate : endDate;
      const end = startDate < endDate ? endDate : startDate;
      onApply(start, end);
    }
    onClose();
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => {}}
          style={styles.content}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Select date</Text>
            <TouchableOpacity onPress={onClose} hitSlop={12}>
              <MaterialCommunityIcons name="close" size={24} color="#374151" />
            </TouchableOpacity>
          </View>

          {!singleOnly ? (
            <View style={styles.modeRow}>
              <TouchableOpacity
                onPress={() => setMode('single')}
                style={[styles.modeButton, mode === 'single' && styles.modeButtonActive]}
              >
                <Text style={[styles.modeText, mode === 'single' && styles.modeTextActive]}>
                  Single date
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setMode('range')}
                style={[styles.modeButton, mode === 'range' && styles.modeButtonActive]}
              >
                <Text style={[styles.modeText, mode === 'range' && styles.modeTextActive]}>
                  Date range
                </Text>
              </TouchableOpacity>
            </View>
          ) : null}

          <View style={styles.pickerRow}>
            <View style={styles.pickerBlock}>
              <Text style={styles.pickerLabel}>{!singleOnly && mode === 'range' ? 'Start' : 'Date'}</Text>
              <DateTimePicker
                value={startDate}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(_, d) => d && setStartDate(d)}
                maximumDate={new Date()}
              />
            </View>
            {!singleOnly && mode === 'range' && (
              <View style={styles.pickerBlock}>
                <Text style={styles.pickerLabel}>End</Text>
                <DateTimePicker
                  value={endDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(_, d) => d && setEndDate(d)}
                  minimumDate={startDate}
                  maximumDate={new Date()}
                />
              </View>
            )}
          </View>

          <View style={styles.actions}>
            <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleApply} style={styles.applyButton} activeOpacity={0.8}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontFamily: FONT_SEMIBOLD,
    color: '#111827',
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  modeButtonActive: {
    backgroundColor: PRIMARY_BLUE,
  },
  modeText: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: '#374151',
  },
  modeTextActive: {
    color: 'white',
  },
  pickerRow: {
    marginBottom: 20,
  },
  pickerBlock: {
    marginBottom: 8,
  },
  pickerLabel: {
    fontSize: 12,
    fontFamily: FONT_MEDIUM,
    color: '#6B7280',
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-end',
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  cancelText: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: '#6B7280',
  },
  applyButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: PRIMARY_BLUE,
    borderRadius: 8,
  },
  applyText: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: 'white',
  },
});
