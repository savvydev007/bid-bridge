
import React from 'react';
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { UseFormReturn } from 'react-hook-form';
import { TeamMemberFormValues } from '@/types/team-sync';

interface BasicInfoBioSectionProps {
  form: UseFormReturn<TeamMemberFormValues>;
}

const BasicInfoBioSection: React.FC<BasicInfoBioSectionProps> = ({ form }) => {
  return (
    <FormField
      control={form.control}
      name="bio"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Professional Bio</FormLabel>
          <FormControl>
            <Textarea 
              placeholder="Enter professional background, experience, and key qualifications..."
              className="min-h-[150px]"
              {...field}
            />
          </FormControl>
          <FormDescription>
            Provide a summary of your professional background, experience, and key qualifications
          </FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default BasicInfoBioSection;
