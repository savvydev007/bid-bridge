
import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const NoDocumentsAlert: React.FC = () => {
  return (
    <Alert className="bg-blue-50 border-[#007bff]/20 mb-6">
      <AlertCircle className="h-4 w-4 text-[#007bff]" />
      <AlertTitle>No Documents Detected</AlertTitle>
      <AlertDescription>
        Upload RFP documents in the Document Upload tab to analyze tone patterns and get customized recommendations.
      </AlertDescription>
    </Alert>
  );
};

export default NoDocumentsAlert;
