
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '@/types/business-details';
import BasicCompanyInfoFields from './BasicCompanyInfoFields';
import EmployeeInfoFields from './EmployeeInfoFields';
import RevenueInfoFields from './RevenueInfoFields';

interface CompanyInformationSectionProps {
  form: UseFormReturn<FormValues>;
  calculateYearsInBusiness: (date?: Date) => string | number;
  businessTypes?: { id: number; name: string }[];
}

const CompanyInformationSection: React.FC<CompanyInformationSectionProps> = ({ 
  form, 
  calculateYearsInBusiness,
  businessTypes 
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-[#004aad]">Company Information</h3>
      
      <BasicCompanyInfoFields 
        form={form} 
        calculateYearsInBusiness={calculateYearsInBusiness}
        businessTypes={businessTypes}
      />

      <EmployeeInfoFields form={form} />

      <RevenueInfoFields form={form} />
    </div>
  );
};

export default CompanyInformationSection;
