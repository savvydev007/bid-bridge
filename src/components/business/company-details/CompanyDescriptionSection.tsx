
import React from 'react';
import { UseFormReturn } from 'react-hook-form';

interface CompanyDescriptionSectionProps {
  form: UseFormReturn<any>;
}

// This section has been removed as requested by the user
const CompanyDescriptionSection: React.FC<CompanyDescriptionSectionProps> = ({ form }) => {
  return null;
};

export default CompanyDescriptionSection;
