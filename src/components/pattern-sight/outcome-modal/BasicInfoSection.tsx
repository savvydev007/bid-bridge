
import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { DatePicker } from '@/components/ui/date-picker';
import { cn } from '@/lib/utils';

interface BasicInfoSectionProps {
  title: string;
  agency: string;
  submissionDate: Date | undefined;
  amount: string;
  errors: Record<string, string>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleDateChange: (date: Date | undefined) => void;
}

export const BasicInfoSection: React.FC<BasicInfoSectionProps> = ({
  title,
  agency,
  submissionDate,
  amount,
  errors,
  handleInputChange,
  handleDateChange,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title" className="font-medium">Proposal Title*</Label>
        <Input
          id="title"
          name="title"
          value={title}
          onChange={handleInputChange}
          placeholder="e.g., DOD Training Program"
          className={cn(errors.title && "border-red-500")}
        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
      </div>
      
      <div>
        <Label htmlFor="agency" className="font-medium">Agency Name*</Label>
        <Input
          id="agency"
          name="agency"
          value={agency}
          onChange={handleInputChange}
          placeholder="e.g., Department of Defense"
          className={cn(errors.agency && "border-red-500")}
        />
        {errors.agency && <p className="text-red-500 text-sm mt-1">{errors.agency}</p>}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="submissionDate" className="font-medium">Submission Date*</Label>
          <div className={cn(errors.submissionDate && "border-red-500 rounded-md")}>
            <DatePicker
              selected={submissionDate}
              onSelect={handleDateChange}
              placeholder="Select date"
              className={cn(errors.submissionDate && "border-red-500")}
            />
          </div>
          {errors.submissionDate && <p className="text-red-500 text-sm mt-1">{errors.submissionDate}</p>}
        </div>
        
        <div>
          <Label htmlFor="amount" className="font-medium">Award Amount*</Label>
          <Input
            id="amount"
            name="amount"
            value={amount}
            onChange={handleInputChange}
            placeholder="e.g., 250000"
            className={cn(errors.amount && "border-red-500")}
          />
          {errors.amount && <p className="text-red-500 text-sm mt-1">{errors.amount}</p>}
        </div>
      </div>
    </div>
  );
};
