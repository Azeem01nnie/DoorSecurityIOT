import { MaterialCommunityIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { FONT_MEDIUM, PRIMARY_BLUE } from '../../constants/tokens';
import { EditProfileHeader } from '../../components/SettingsPage/EditProfileHeader';
import { ParallaxPageLayout } from '../../components/ParallaxPageLayout';

const PLACEHOLDER_GRAY = '#AAAAAA';
const TEXT_ACTIVE = '#212121';

export default function EditProfileScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [birthDateValue, setBirthDateValue] = useState(new Date());
  const [showSavedCheck, setShowSavedCheck] = useState(false);
  const [showBirthDatePicker, setShowBirthDatePicker] = useState(false);

  const inputBaseStyle = [styles.input, { color: TEXT_ACTIVE }];
  const markAsSaved = () => setShowSavedCheck(true);
  const formatDate = (date: Date) => {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = String(date.getFullYear());
    return `${month}/${day}/${year}`;
  };
  const handleBirthDateChange = (_: unknown, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowBirthDatePicker(false);
    }
    if (!selectedDate) {
      return;
    }
    setBirthDateValue(selectedDate);
    setDateOfBirth(formatDate(selectedDate));
    markAsSaved();
  };

  return (
    <>
      <StatusBar style="light" />
      <ParallaxPageLayout
        headerContent={
          <EditProfileHeader
            userName={`${firstName || 'Jane'} ${lastName || 'Doe'}`.trim() || 'Jane Doe'}
            userEmail={email || 'janedoe@gmail.com'}
            showSavedCheck={showSavedCheck}
            onCheckPress={() => setShowSavedCheck(false)}
          />
        }
        headerHeight={280}
        gradientPaddingBottom={24}
        contentPaddingTop={24}
        contentPaddingHorizontal={20}
        contentMinHeight={400}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.form}
        >
          <View style={styles.row}>
            <View style={styles.halfField}>
              <Text style={styles.label}>First Name</Text>
              <TextInput
                style={inputBaseStyle}
                value={firstName}
                onFocus={markAsSaved}
                onChangeText={(value) => {
                  setFirstName(value);
                  markAsSaved();
                }}
                placeholder="e.g. John"
                placeholderTextColor={PLACEHOLDER_GRAY}
              />
            </View>
            <View style={styles.halfField}>
              <Text style={styles.label}>Last Name</Text>
              <TextInput
                style={inputBaseStyle}
                value={lastName}
                onFocus={markAsSaved}
                onChangeText={(value) => {
                  setLastName(value);
                  markAsSaved();
                }}
                placeholder="e.g. Doe"
                placeholderTextColor={PLACEHOLDER_GRAY}
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputWithIcon}>
              <MaterialCommunityIcons
                name="email-outline"
                size={20}
                color={PLACEHOLDER_GRAY}
                style={styles.inputIcon}
              />
              <TextInput
                style={[inputBaseStyle, styles.inputWithIconText]}
                value={email}
                onFocus={markAsSaved}
                onChangeText={(value) => {
                  setEmail(value);
                  markAsSaved();
                }}
                placeholder="example@gmail.com"
                placeholderTextColor={PLACEHOLDER_GRAY}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Contact Number</Text>
            <View style={styles.inputWithIcon}>
              <MaterialCommunityIcons
                name="phone-outline"
                size={20}
                color={PLACEHOLDER_GRAY}
                style={styles.inputIcon}
              />
              <TextInput
                style={[inputBaseStyle, styles.inputWithIconText]}
                value={contactNumber}
                onFocus={markAsSaved}
                onChangeText={(value) => {
                  setContactNumber(value);
                  markAsSaved();
                }}
                placeholder="(+ 63)"
                placeholderTextColor={PLACEHOLDER_GRAY}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Date of Birth</Text>
            <View style={styles.inputWithIcon}>
              <MaterialCommunityIcons
                name="cake-variant-outline"
                size={20}
                color={PLACEHOLDER_GRAY}
                style={styles.inputIcon}
              />
              <TextInput
                style={[inputBaseStyle, styles.inputWithIconText]}
                value={dateOfBirth}
                placeholder="00/00/0000"
                placeholderTextColor={PLACEHOLDER_GRAY}
                editable={false}
              />
              <TouchableOpacity
                onPress={() => {
                  setShowBirthDatePicker(true);
                  markAsSaved();
                }}
                style={styles.dateActionButton}
                hitSlop={8}
              >
                <MaterialCommunityIcons
                  name="calendar"
                  size={20}
                  color={PLACEHOLDER_GRAY}
                />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </ParallaxPageLayout>
      {showBirthDatePicker ? (
        <DateTimePicker
          value={birthDateValue}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          maximumDate={new Date()}
          onChange={handleBirthDateChange}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  form: {
    flex: 1,
    paddingBottom: 24,
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  halfField: {
    flex: 1,
  },
  field: {
    marginTop: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: PRIMARY_BLUE,
    marginBottom: 5,
  },
  input: {
    fontSize: 13,
    fontFamily: FONT_MEDIUM,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: 'white',
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: 'white',
  },
  inputIcon: {
    marginLeft: 16,
  },
  inputWithIconText: {
    flex: 1,
    marginLeft: 12,
    paddingVertical: 12,
    paddingRight: 16,
    borderWidth: 0,
  },
  dateActionButton: {
    marginRight: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
