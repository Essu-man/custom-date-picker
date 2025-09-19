'use client';

import React, { useState } from 'react';
import { CustomDatePicker } from 'custom-date-picker';

export default function DatePickerExample() {
  const [selectedDate, setSelectedDate] = useState<Date>();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Custom Date Picker Example
        </h1>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select a Date
            </label>
            <CustomDatePicker
              value={selectedDate}
              onChange={setSelectedDate}
              placeholder="Choose your date"
              className="w-full"
            />
          </div>
          
          {selectedDate && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="text-sm font-medium text-green-800 mb-1">
                Selected Date:
              </h3>
              <p className="text-green-700">
                {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          )}
          
          <div className="mt-6">
            <button
              onClick={() => setSelectedDate(undefined)}
              className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              Clear Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
