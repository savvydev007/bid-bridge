
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { FormValues } from '@/types/business-details';

interface IndustryFocusSectionProps {
  form: UseFormReturn<FormValues>;
  industries?: { id: number; name: string }[];
}

const IndustryFocusSection: React.FC<IndustryFocusSectionProps> = ({ form, industries }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-[#004aad]">Industry Focus</h3>
      
      <FormField
        control={form.control}
        name="industry_focus"
        render={() => (
          <FormItem>
            <FormLabel className="text-base">Primary Industries</FormLabel>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
              {industries?.map((industry) => (
                <FormField
                  key={industry.id}
                  control={form.control}
                  name="industry_focus"
                  render={({ field }) => {
                    const currentValue = field.value || [];
                    return (
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={currentValue.includes(industry.name)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                field.onChange([...currentValue, industry.name]);
                              } else {
                                field.onChange(currentValue.filter((value: string) => value !== industry.name));
                              }
                            }}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal cursor-pointer">
                          {industry.name}
                        </FormLabel>
                      </FormItem>
                    );
                  }}
                />
              ))}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="other_industry"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Other Industry (if not listed above)</FormLabel>
            <FormControl>
              <Input 
                placeholder="e.g., Renewable Energy Technology, Biotechnology, or any specialized industry not listed above"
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

export default IndustryFocusSection;
