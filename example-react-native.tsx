import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { CustomDatePickerNative } from 'essun-dp';

export default function DatePickerExample() {
  const [selectedDate, setSelectedDate] = useState<Date>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Custom Date Picker Example</Text>
        
        <View style={styles.pickerContainer}>
          <Text style={styles.label}>Select a Date</Text>
          <CustomDatePickerNative
            value={selectedDate}
            onChange={setSelectedDate}
            placeholder="Choose your date"
            style={styles.picker}
          />
        </View>
        
        {selectedDate && (
          <View style={styles.selectedContainer}>
            <Text style={styles.selectedTitle}>Selected Date:</Text>
            <Text style={styles.selectedDate}>
              {selectedDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 32,
  },
  pickerContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  picker: {
    width: '100%',
  },
  selectedContainer: {
    backgroundColor: '#D1FAE5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 8,
    padding: 16,
  },
  selectedTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065F46',
    marginBottom: 4,
  },
  selectedDate: {
    fontSize: 16,
    color: '#047857',
  },
});
