
import React from 'react';
import { Card } from '@/components/ui/card';
import { useSmartSummary } from '@/hooks/use-smart-summary';
import SmartSummaryTab from './SmartSummaryTab';
import { SmartSummaryProps } from '@/types/smart-summary';

export const SmartSummary: React.FC<SmartSummaryProps> = ({ 
  documentId, 
  mainDocument, 
  data, 
  onRefresh 
}) => {
  // console.log("SmartSummary rendering with documentId:", documentId);
  
  if (!documentId) {
    return (
      <Card className="p-6 flex justify-center items-center min-h-[200px]">
        <p className="text-gray-500">No document selected. Please select a document to generate a smart summary.</p>
      </Card>
    );
  }

  return (
    <SmartSummaryTab
      documentId={documentId}
      projectId={mainDocument?.bid_project_id}
    />
  );
};
