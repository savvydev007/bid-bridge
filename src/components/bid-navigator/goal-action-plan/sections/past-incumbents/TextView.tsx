
import React from 'react';
import { TextViewProps } from './index';
import { Card } from '@/components/ui/card';

export const TextView: React.FC<TextViewProps> = ({ sectionData, isLoading }) => {
  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6 mb-2"></div>
      </div>
    );
  }

  return (
    <Card className="whitespace-pre-line bg-blue-50/30 p-4 rounded border border-[#004aad]/20 text-sm shadow-sm">
      {sectionData?.pastIncumbentsInfo || "No information available about past incumbents."}
    </Card>
  );
};
