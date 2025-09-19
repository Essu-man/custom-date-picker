import * as React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns';

export interface CustomDatePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  style?: any;
}

const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

// This component will only work when React Native is available
// Users need to import it only in React Native environments
export function CustomDatePickerNative(props: CustomDatePickerProps) {
  // Check if we're in a React Native environment
  if (typeof window !== 'undefined') {
    throw new Error('CustomDatePickerNative can only be used in React Native environments. Use CustomDatePicker for web.');
  }

  // Dynamic imports for React Native components
  // @ts-ignore - React Native will be available at runtime
  const ReactNative = eval('require')('react-native');
  const {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
    Dimensions,
  } = ReactNative;

  const {
    value,
    onChange,
    placeholder = "Select date",
    disabled = false,
    style,
  } = props;

  const [isOpen, setIsOpen] = React.useState(false);
  const [currentMonth, setCurrentMonth] = React.useState(value || new Date());
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(value);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Add days from previous month to fill the first week
  const firstDayOfWeek = monthStart.getDay();
  const prevMonthDays = [];
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const prevDay = new Date(monthStart);
    prevDay.setDate(prevDay.getDate() - (i + 1));
    prevMonthDays.push(prevDay);
  }

  // Add days from next month to fill the last week
  const lastDayOfWeek = monthEnd.getDay();
  const nextMonthDays = [];
  for (let i = 1; i <= (6 - lastDayOfWeek); i++) {
    const nextDay = new Date(monthEnd);
    nextDay.setDate(nextDay.getDate() + i);
    nextMonthDays.push(nextDay);
  }

  const allDays = [...prevMonthDays, ...calendarDays, ...nextMonthDays];

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    onChange?.(date);
    setIsOpen(false);
  };

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const { width } = Dimensions.get('window');

  const styles = StyleSheet.create({
    container: {
      position: 'relative',
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 40,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderWidth: 1,
      borderColor: '#D1D5DB',
      borderRadius: 8,
      backgroundColor: 'white',
    },
    disabledInput: {
      opacity: 0.5,
      backgroundColor: '#F9FAFB',
    },
    inputText: {
      fontSize: 14,
      color: '#111827',
    },
    placeholderText: {
      color: '#9CA3AF',
    },
    iconText: {
      fontSize: 16,
      color: '#9CA3AF',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    modalContent: {
      backgroundColor: 'white',
      borderRadius: 24,
      width: width - 40,
      maxWidth: 400,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 8,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 24,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    iconContainer: {
      width: 40,
      height: 40,
      backgroundColor: '#04A84A',
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#111827',
    },
    headerSubtitle: {
      fontSize: 14,
      color: '#04A84A',
      fontWeight: '500',
    },
    selectedDateContainer: {
      backgroundColor: 'rgba(4, 168, 74, 0.1)',
      borderRadius: 16,
      paddingHorizontal: 20,
      paddingVertical: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: 'rgba(4, 168, 74, 0.2)',
    },
    selectedLabel: {
      fontSize: 12,
      color: '#6B7280',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    selectedDay: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#04A84A',
      marginTop: 4,
    },
    calendarContainer: {
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      borderRadius: 16,
      padding: 20,
      marginHorizontal: 24,
      borderWidth: 1,
      borderColor: 'rgba(229, 231, 235, 0.5)',
    },
    monthNavigation: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    navButton: {
      padding: 8,
      borderRadius: 8,
    },
    monthTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#111827',
    },
    weekDaysContainer: {
      flexDirection: 'row',
      marginBottom: 8,
    },
    weekDay: {
      flex: 1,
      textAlign: 'center',
      fontSize: 14,
      fontWeight: 'bold',
      color: '#111827',
      paddingVertical: 8,
    },
    daysGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    dayButton: {
      width: '14.28%',
      aspectRatio: 1,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      margin: 0.5,
    },
    currentMonthDay: {
      // Default styling for current month days
    },
    selectedDayButton: {
      backgroundColor: '#04A84A',
      transform: [{ scale: 1.05 }],
    },
    todayDay: {
      backgroundColor: '#F3F4F6',
    },
    dayText: {
      fontSize: 14,
      color: '#D1D5DB',
    },
    currentMonthText: {
      color: '#111827',
    },
    selectedDayText: {
      color: 'white',
      fontWeight: '600',
    },
    todayText: {
      color: '#111827',
      fontWeight: 'bold',
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 24,
      paddingTop: 16,
    },
    footerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    footerDot: {
      width: 16,
      height: 16,
      backgroundColor: '#04A84A',
      borderRadius: 8,
      marginRight: 12,
    },
    footerText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#374151',
    },
    footerRight: {
      backgroundColor: 'rgba(4, 168, 74, 0.05)',
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 8,
    },
    footerDate: {
      fontSize: 14,
      fontWeight: 'bold',
      color: '#04A84A',
    },
  });

  return (
    <View style={[styles.container, style]}>
      {/* Input Field */}
      <TouchableOpacity
        style={[
          styles.inputContainer,
          disabled && styles.disabledInput
        ]}
        onPress={() => !disabled && setIsOpen(true)}
        disabled={disabled}
      >
        <Text style={[
          styles.inputText,
          !selectedDate && styles.placeholderText
        ]}>
          {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : placeholder}
        </Text>
        <Text style={styles.iconText}>📅</Text>
      </TouchableOpacity>

      {/* Modal Calendar */}
      <Modal
        visible={isOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header Section */}
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <View style={styles.iconContainer}>
                  <Text style={styles.iconText}>📅</Text>
                </View>
                <View>
                  <Text style={styles.headerTitle}>Select Date</Text>
                  <Text style={styles.headerSubtitle}>
                    {selectedDate ? format(selectedDate, 'EEEE, MMMM do') : 'Choose a date'}
                  </Text>
                </View>
              </View>
              <View style={styles.selectedDateContainer}>
                <Text style={styles.selectedLabel}>Selected</Text>
                <Text style={styles.selectedDay}>
                  {selectedDate ? format(selectedDate, 'dd') : '--'}
                </Text>
              </View>
            </View>

            {/* Calendar Grid */}
            <View style={styles.calendarContainer}>
              {/* Month Navigation */}
              <View style={styles.monthNavigation}>
                <TouchableOpacity onPress={handlePrevMonth} style={styles.navButton}>
                  <Text style={styles.iconText}>‹</Text>
                </TouchableOpacity>
                
                <Text style={styles.monthTitle}>
                  {format(currentMonth, 'MMMM yyyy')}
                </Text>
                
                <TouchableOpacity onPress={handleNextMonth} style={styles.navButton}>
                  <Text style={styles.iconText}>›</Text>
                </TouchableOpacity>
              </View>

              {/* Week Days Header */}
              <View style={styles.weekDaysContainer}>
                {weekDays.map((day) => (
                  <Text key={day} style={styles.weekDay}>
                    {day}
                  </Text>
                ))}
              </View>

              {/* Calendar Days Grid */}
              <View style={styles.daysGrid}>
                {allDays.map((day, index) => {
                  const isCurrentMonth = isSameMonth(day, currentMonth);
                  const isSelected = selectedDate && isSameDay(day, selectedDate);
                  const isTodayDate = isToday(day);

                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => isCurrentMonth && handleDateSelect(day)}
                      style={[
                        styles.dayButton,
                        isCurrentMonth && styles.currentMonthDay,
                        isSelected && styles.selectedDayButton,
                        isTodayDate && !isSelected && styles.todayDay,
                      ]}
                      disabled={!isCurrentMonth}
                    >
                      <Text style={[
                        styles.dayText,
                        isCurrentMonth && styles.currentMonthText,
                        isSelected && styles.selectedDayText,
                        isTodayDate && !isSelected && styles.todayText,
                      ]}>
                        {format(day, 'd')}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Footer Section */}
            <View style={styles.footer}>
              <View style={styles.footerLeft}>
                <View style={styles.footerDot} />
                <Text style={styles.footerText}>Date Selected</Text>
              </View>
              <View style={styles.footerRight}>
                <Text style={styles.footerDate}>
                  {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : 'No date selected'}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default CustomDatePickerNative;