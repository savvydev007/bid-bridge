
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FormValues } from '@/types/business-details';

interface ContactPersonSectionProps {
  form: UseFormReturn<FormValues>;
}

const ContactPersonSection: React.FC<ContactPersonSectionProps> = ({ form }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-[#004aad]">Primary Contact Person</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="contact_person_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Person Name</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g., John Smith, Director of Business Development"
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
          name="contact_person_email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Person Email</FormLabel>
              <FormControl>
                <Input 
                  type="email"
                  placeholder="e.g., john.smith@yourcompany.com"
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
          name="contact_person_phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Person Phone</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g., (555) 123-4567"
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
          name="contact_person_linkedin"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Person LinkedIn</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g., https://linkedin.com/in/johnsmith"
                  {...field}
                  value={field.value || ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
};

export default ContactPersonSection;
