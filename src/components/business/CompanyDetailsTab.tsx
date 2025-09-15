
import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '@/types/business-details';

// Import refactored components
import ContactPersonSection from './company-details/ContactPersonSection';
import CompanyInformationSection from './company-details/CompanyInformationSection';
import IndustryFocusSection from './company-details/IndustryFocusSection';

interface CompanyDetailsTabProps {
  form: UseFormReturn<FormValues>;
  calculateYearsInBusiness: (date?: Date) => string | number;
  businessTypes?: { id: number; name: string }[];
  industries?: { id: number; name: string }[];
}

const CompanyDetailsTab: React.FC<CompanyDetailsTabProps> = ({ 
  form, 
  calculateYearsInBusiness,
  businessTypes,
  industries 
}) => {
  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-semibold">Company Details</h2>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Contact Person Section */}
        <ContactPersonSection form={form} />
        
        {/* Company Information Section */}
        <CompanyInformationSection 
          form={form} 
          calculateYearsInBusiness={calculateYearsInBusiness}
          businessTypes={businessTypes}
        />
        
        {/* Industry Focus Section */}
        <IndustryFocusSection form={form} industries={industries} />
      </CardContent>
    </Card>
  );
};

export default CompanyDetailsTab;
