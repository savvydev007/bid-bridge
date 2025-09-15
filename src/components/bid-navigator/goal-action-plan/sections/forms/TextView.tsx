
import React from 'react';
import { RequiredFormItem } from '../../types';
import { Card } from '@/components/ui/card';

interface TextViewProps {
  requiredForms: RequiredFormItem[];
  sectionData?: any;
  isLoading?: boolean;
}

export const TextView: React.FC<TextViewProps> = ({ 
  requiredForms, 
  sectionData,
  isLoading = false 
}) => {
  // Handle data from either requiredForms or sectionData
  const formsData = requiredForms || (sectionData?.requiredForms || []);
  
  if (isLoading) {
    return <div className="text-gray-500 italic">Loading forms information...</div>;
  }

  const formatRequiredForms = () => {
    if (!formsData || formsData.length === 0) {
      return null;
    }
    
    return formsData
      .map((item) => {
        return `Form Name: ${item.name || 'N/A'}
Description: ${item.description || 'N/A'}
${item.deadline ? `Deadline: ${item.deadline}` : ''}
${item.location ? `Location: ${item.location}` : ''}
${item.url ? `URL: ${item.url}` : ''}
${item.notes ? `Notes: ${item.notes}` : ''}`;
      })
      .join('\n\n');
  };

  return (
    <Card className="whitespace-pre-line bg-blue-50/30 p-4 rounded border border-[#004aad]/20 text-sm shadow-sm">
      {formatRequiredForms() || "No forms information available."}
    </Card>
  );
};
