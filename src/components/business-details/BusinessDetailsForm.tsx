
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '@/types/business-details';
import BasicInfoTab from '@/components/business/BasicInfoTab';
import CompanyDetailsTab from '@/components/business/CompanyDetailsTab';
import ComplianceTab from '@/components/business/ComplianceTab';
import BrandDetailsTab from '@/components/business/BrandDetailsTab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface BusinessDetailsFormProps {
  form: UseFormReturn<any>;
  industryOptions: { id: number; name: string }[];
  businessTypeOptions: { id: number; name: string }[];
}

const BusinessDetailsForm: React.FC<BusinessDetailsFormProps> = ({
  form,
  industryOptions,
  businessTypeOptions
}) => {
  // Helper function to calculate years in business
  const calculateYearsInBusiness = (date?: Date) => {
    if (!date) return 'N/A';
    const today = new Date();
    const formationYear = date.getFullYear();
    const currentYear = today.getFullYear();
    return currentYear - formationYear;
  };

  return (
    <Tabs defaultValue="basic-info" className="w-full">
      <TabsList className="grid grid-cols-4 mb-6">
        <TabsTrigger value="basic-info">Basic Information</TabsTrigger>
        <TabsTrigger value="brand-details">Brand Details</TabsTrigger>
        <TabsTrigger value="company-details">Company Details</TabsTrigger>
        <TabsTrigger value="compliance">Compliance & IDs</TabsTrigger>
      </TabsList>
      
      <TabsContent value="basic-info">
        <BasicInfoTab form={form} />
      </TabsContent>
      
      <TabsContent value="brand-details">
        <BrandDetailsTab form={form} />
      </TabsContent>
      
      <TabsContent value="company-details">
        <CompanyDetailsTab 
          form={form}
          calculateYearsInBusiness={calculateYearsInBusiness}
          businessTypes={businessTypeOptions}
          industries={industryOptions}
        />
      </TabsContent>
      
      <TabsContent value="compliance">
        <ComplianceTab form={form} />
      </TabsContent>
    </Tabs>
  );
};

export default BusinessDetailsForm;
