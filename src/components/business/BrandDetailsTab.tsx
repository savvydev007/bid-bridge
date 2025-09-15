
import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { UseFormReturn } from 'react-hook-form';
import { FormValues } from '@/types/business-details';
import CompanyLogoUploader from './brand-details/CompanyLogoUploader';
import BrandingFieldsSection from './brand-details/BrandingFieldsSection';
import SocialMediaSection from './brand-details/SocialMediaSection';
import EmailSignatureSection from './brand-details/EmailSignatureSection';

interface BrandDetailsTabProps {
  form: UseFormReturn<FormValues>;
}

const BrandDetailsTab: React.FC<BrandDetailsTabProps> = ({ form }) => {
  return (
    <Card>
      <CardHeader>
        <h2 className="text-xl font-semibold text-[#004aad]">Brand Details</h2>
      </CardHeader>
      <CardContent className="space-y-6">
        <CompanyLogoUploader form={form} />
        <BrandingFieldsSection form={form} />
        <SocialMediaSection form={form} />
        <EmailSignatureSection form={form} />
      </CardContent>
    </Card>
  );
};

export default BrandDetailsTab;
