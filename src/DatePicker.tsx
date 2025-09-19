import * as React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns';

// Utility function to merge class names (similar to cn from shadcn/ui)
const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export interface CustomDatePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function CustomDatePicker({
  value,
  onChange,
  placeholder = "Select date",
  className,
  disabled = false,
}: CustomDatePickerProps) {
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

  const handleToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    setSelectedDate(today);
    onChange?.(today);
    setIsOpen(false);
  };

  return (
    <div className={cn("relative", className)}>
      {/* Input Field */}
      <div
        className={cn(
          "flex items-center justify-between w-full h-10 px-3 py-2 border border-gray-300 rounded-md bg-white text-sm",
          "hover:border-gray-400 focus-within:border-[#04A84A] focus-within:ring-1 focus-within:ring-[#04A84A]",
          "transition-colors duration-200",
          disabled && "opacity-50 cursor-not-allowed bg-gray-50"
        )}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span className={cn(
          "text-gray-900",
          !selectedDate && "text-gray-400"
        )}>
          {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : placeholder}
        </span>
        <CalendarIcon className="h-4 w-4 text-gray-400" />
      </div>

      {/* Calendar Dropdown - Matching the image design */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-96 bg-gradient-to-br from-green-50 via-white to-green-50 rounded-3xl shadow-2xl border border-green-200/50 backdrop-blur-sm z-50">
          {/* Header Section */}
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#04A84A] to-[#038A3F] rounded-xl flex items-center justify-center shadow-lg">
                <CalendarIcon className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Select Date</h3>
                <p className="text-sm text-[#04A84A] font-medium">
                  {selectedDate ? format(selectedDate, 'EEEE, MMMM do') : 'Choose a date'}
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#04A84A]/10 to-[#038A3F]/10 rounded-2xl px-5 py-4 text-center border border-[#04A84A]/20 shadow-lg">
              <p className="text-xs text-gray-600 uppercase font-semibold tracking-wide">Selected</p>
              <p className="text-3xl font-bold text-[#04A84A] mt-1">
                {selectedDate ? format(selectedDate, 'dd') : '--'}
              </p>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-xl border border-gray-100/50 mx-6">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              
              <h3 className="text-lg font-bold text-gray-800">
                {format(currentMonth, 'MMMM yyyy')}
              </h3>
              
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {/* Week Days Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-bold text-gray-800 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {allDays.map((day, index) => {
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const isTodayDate = isToday(day);

                return (
                  <button
                    key={index}
                    onClick={() => isCurrentMonth && handleDateSelect(day)}
                    className={cn(
                      "h-12 w-12 text-sm rounded-lg transition-all duration-200",
                      "flex items-center justify-center font-medium",
                      isCurrentMonth
                        ? "text-gray-900 hover:bg-gray-100"
                        : "text-gray-300 cursor-not-allowed",
                      isSelected && "bg-[#04A84A] text-white hover:bg-[#038A3F] shadow-lg transform scale-105",
                      isTodayDate && !isSelected && "bg-gray-100 text-gray-900 font-bold"
                    )}
                    disabled={!isCurrentMonth}
                  >
                    {format(day, 'd')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Section */}
          <div className="flex items-center justify-between p-6 pt-4">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-gradient-to-br from-[#04A84A] to-[#038A3F] rounded-full shadow-sm"></div>
              <span className="text-sm font-semibold text-gray-700">Date Selected</span>
            </div>
            <div className="text-sm font-bold text-[#04A84A] bg-[#04A84A]/5 px-3 py-1 rounded-lg">
              {selectedDate ? format(selectedDate, 'MMM dd, yyyy') : 'No date selected'}
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}

export default CustomDatePicker;