
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { FormValues } from '@/types/business-details';

interface CompanyDescriptionFieldsProps {
  form: UseFormReturn<FormValues>;
}

const CompanyDescriptionFields: React.FC<CompanyDescriptionFieldsProps> = ({ form }) => {
  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="company_overview"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Company Overview</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., ABC Tech Solutions is a certified 8(a) small business founded in 2015, specializing in cloud infrastructure and cybersecurity solutions for federal agencies. We have successfully delivered over $10M in government contracts while maintaining security clearances and compliance with federal regulations."
                className="min-h-[120px] resize-y"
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
        name="company_bio"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Company Bio</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="e.g., Our team combines 15+ years of government contracting experience with cutting-edge technology expertise. We pride ourselves on delivering secure, scalable solutions that help agencies modernize their operations while maintaining strict compliance standards."
                className="min-h-[120px] resize-y"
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

export default CompanyDescriptionFields;
