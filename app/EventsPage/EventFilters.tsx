import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { DatePickerModal } from '../../components/shared/DatePickerModal';
import { FONT_MEDIUM } from '../../constants/tokens';

// Type moved directly to this file
type EventFilter = 'all' | 'today' | 'yesterday' | 'week';

const FILTERS: { key: EventFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'today', label: 'Today' },
  { key: 'yesterday', label: 'Yesterday' },
  { key: 'week', label: 'This Week' },
];

interface EventFiltersProps {
  activeFilter: EventFilter;
  onFilterChange: (filter: EventFilter) => void;
  onDateSelect?: (startDate: Date, endDate?: Date) => void;
}

export function EventFilters({
  activeFilter,
  onFilterChange,
  onDateSelect,
}: EventFiltersProps) {
  const [datePickerVisible, setDatePickerVisible] = useState(false);

  const handleCalendarPress = () => {
    setDatePickerVisible(true);
  };

  const handleDateApply = (startDate: Date, endDate?: Date) => {
    onDateSelect?.(startDate, endDate);
    setDatePickerVisible(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {FILTERS.map(({ key, label }) => {
          const isActive = activeFilter === key;
          return (
            <TouchableOpacity
              key={key}
              onPress={() => onFilterChange(key)}
              activeOpacity={0.8}
              style={styles.buttonWrapper}
            >
              {isActive ? (
                <LinearGradient
                  colors={['#26658C', '#011C40']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradientButton}
                >
                  <Text style={styles.activeText}>{label}</Text>
                </LinearGradient>
              ) : (
                <View style={styles.outlineButton}>
                  <Text style={styles.inactiveText}>{label}</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity
          style={styles.calendarButton}
          activeOpacity={0.8}
          onPress={handleCalendarPress}
        >
          <MaterialCommunityIcons name="calendar" size={20} color="#374151" />
        </TouchableOpacity>
      </ScrollView>
      <DatePickerModal
        visible={datePickerVisible}
        onClose={() => setDatePickerVisible(false)}
        onApply={handleDateApply}
      />
    </View>
  );
}

const BUTTON_HEIGHT = 40;

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 8,
  },
  buttonWrapper: {
    borderRadius: 8,
    overflow: 'hidden',
    minHeight: BUTTON_HEIGHT,
    justifyContent: 'center',
  },
  gradientButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    minHeight: BUTTON_HEIGHT,
    justifyContent: 'center',
  },
  outlineButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: BUTTON_HEIGHT,
    justifyContent: 'center',
  },
  activeText: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: 'white',
  },
  inactiveText: {
    fontSize: 14,
    fontFamily: FONT_MEDIUM,
    color: '#26658C',
  },
  calendarButton: {
    paddingHorizontal: 12,
    minHeight: BUTTON_HEIGHT,
    borderRadius: 8,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
