
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FormValues } from '@/types/business-details';

interface EmployeeInfoFieldsProps {
  form: UseFormReturn<FormValues>;
}

const EmployeeInfoFields: React.FC<EmployeeInfoFieldsProps> = ({ form }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        control={form.control}
        name="full_time_employees"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Full-Time Employees</FormLabel>
            <FormControl>
              <Input 
                type="number"
                placeholder="e.g., 25 (number of full-time staff)"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="part_time_employees"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Part-Time Employees</FormLabel>
            <FormControl>
              <Input 
                type="number"
                placeholder="e.g., 5 (number of part-time staff)"
                {...field}
                value={field.value || ''}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default EmployeeInfoFields;
