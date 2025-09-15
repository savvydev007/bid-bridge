
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FormValues } from '@/types/business-details';

interface SocialMediaSectionProps {
  form: UseFormReturn<FormValues>;
}

const SocialMediaSection: React.FC<SocialMediaSectionProps> = ({ form }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-medium">Social Media Links</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={form.control}
          name="social_linkedin"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">LinkedIn</FormLabel>
              <FormControl>
                <Input 
                  placeholder="https://linkedin.com/company/your-company"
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
          name="social_twitter"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Twitter</FormLabel>
              <FormControl>
                <Input 
                  placeholder="https://twitter.com/yourcompany"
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
          name="social_facebook"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Facebook</FormLabel>
              <FormControl>
                <Input 
                  placeholder="https://facebook.com/yourcompany"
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
          name="social_instagram"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm">Instagram</FormLabel>
              <FormControl>
                <Input 
                  placeholder="https://instagram.com/yourcompany"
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

export default SocialMediaSection;
