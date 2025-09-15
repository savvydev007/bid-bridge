
import React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from '@/components/ui/popover';
import { DateSectionProps } from './types';

const DateSection: React.FC<DateSectionProps> = ({ 
  formData, 
  handleChange, 
  startDateOpen, 
  setStartDateOpen, 
  dueDateOpen, 
  setDueDateOpen 
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Start Date*</Label>
        <Popover open={startDateOpen} onOpenChange={setStartDateOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal border border-gray-300 h-10 px-3"
            >
              <CalendarIcon className="mr-2 h-4 w-4 text-gray-500" />
              {formData.startDate ? format(new Date(formData.startDate), 'MM/dd/yy') : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-white shadow-lg rounded-md border border-gray-200 pointer-events-auto" align="start">
            <Calendar
              mode="single"
              selected={formData.startDate ? new Date(formData.startDate) : undefined}
              onSelect={(date) => {
                if (date) {
                  handleChange('startDate', format(date, 'yyyy-MM-dd'));
                  setStartDateOpen(false);
                }
              }}
              initialFocus
              captionLayout="dropdown-buttons"
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>
      
      <div className="space-y-2">
        <Label>Due Date*</Label>
        <Popover open={dueDateOpen} onOpenChange={setDueDateOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal border border-gray-300 h-10 px-3"
            >
              <CalendarIcon className="mr-2 h-4 w-4 text-gray-500" />
              {formData.dueDate ? format(new Date(formData.dueDate), 'MM/dd/yy') : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-white shadow-lg rounded-md border border-gray-200 pointer-events-auto" align="start">
            <Calendar
              mode="single"
              selected={formData.dueDate ? new Date(formData.dueDate) : undefined}
              onSelect={(date) => {
                if (date) {
                  handleChange('dueDate', format(date, 'yyyy-MM-dd'));
                  setDueDateOpen(false);
                }
              }}
              initialFocus
              captionLayout="dropdown-buttons"
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default DateSection;
