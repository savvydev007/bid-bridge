
import React from 'react';
import { Label } from '@/components/ui/label';
import { DatePicker } from '@/components/ui/date-picker';
import { Calendar, Info } from 'lucide-react';

interface DateRangeFiltersProps {
  startDate: Date | undefined;
  endDate: Date | undefined;
  onStartDateChange: (date: Date | undefined) => void;
  onEndDateChange: (date: Date | undefined) => void;
}

const DateRangeFilters: React.FC<DateRangeFiltersProps> = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange
}) => {
  return (
    <div className="space-y-2 mt-4">
      <div className="flex items-center gap-2 mb-2 text-gray-600 text-sm font-medium">
        <Info size={16} className="text-blue-500" />
        Select date range to filter results
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label className="flex items-center gap-1 mb-3">
            <Calendar size={16} className="text-gray-500" />
            Start Date
          </Label>
          <DatePicker 
            selected={startDate} 
            onSelect={onStartDateChange} 
            placeholder="Select start date" 
            className="border-gray-300" 
          />
        </div>
        <div>
          <Label className="flex items-center gap-1 mb-3">
            <Calendar size={16} className="text-gray-500" />
            End Date
          </Label>
          <DatePicker 
            selected={endDate} 
            onSelect={onEndDateChange} 
            placeholder="Select end date" 
            className="border-gray-300" 
          />
        </div>
      </div>
    </div>
  );
};

export default DateRangeFilters;
