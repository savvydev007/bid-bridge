
import React, { useEffect } from 'react';
import SmartSummaryTab from './SmartSummaryTab';
import { useSmartSummary } from '@/hooks/use-smart-summary';

export interface SmartSummaryProps {
  documentId: string | null;
  projectId?: string | null;
}

export const SmartSummary: React.FC<SmartSummaryProps> = ({ documentId, projectId }) => {
  // Debug log to verify props are received
  useEffect(() => {
    // console.log('SmartSummary component mounted with:', { documentId, projectId });
  }, [documentId, projectId]);

  return (
    <div className="w-full">
      <SmartSummaryTab documentId={documentId} projectId={projectId} />
    </div>
  );
};

export default SmartSummary;
