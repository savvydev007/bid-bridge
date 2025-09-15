
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FormValues } from '@/types/business-details';
import { formatCurrency, parseCurrencyValue } from '@/utils/currency';

interface RevenueInfoFieldsProps {
  form: UseFormReturn<FormValues>;
}

const RevenueInfoFields: React.FC<RevenueInfoFieldsProps> = ({ form }) => {
  const handleCurrencyChange = (field: any, value: string) => {
    const formattedValue = formatCurrency(value);
    field.onChange(formattedValue);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        control={form.control}
        name="annual_revenue"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Annual Revenue</FormLabel>
            <FormControl>
              <Input 
                placeholder="e.g., $2,500,000"
                {...field}
                value={field.value || ''}
                onChange={(e) => handleCurrencyChange(field, e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="annual_revenue_goal"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Annual Revenue Goal</FormLabel>
            <FormControl>
              <Input 
                placeholder="e.g., $3,500,000"
                {...field}
                value={field.value || ''}
                onChange={(e) => handleCurrencyChange(field, e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};

export default RevenueInfoFields;
