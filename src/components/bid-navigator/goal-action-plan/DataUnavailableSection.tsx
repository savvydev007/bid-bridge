
import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, FileText } from 'lucide-react';

interface DataUnavailableSectionProps {
  message?: string;
  mainDocument?: {
    name?: string;
    file_name?: string;
    type?: string;
    document_type?: string;
  } | null;
}

export const DataUnavailableSection: React.FC<DataUnavailableSectionProps> = ({ 
  message = "No data available for this section. Please generate the Goal Action Plan first.",
  mainDocument = null
}) => {
  // When mainDocument exists, always show the ready for analysis message
  if (mainDocument) {
    const documentName = 'file_name' in mainDocument 
      ? mainDocument.file_name 
      : 'name' in mainDocument 
        ? mainDocument.name 
        : 'Unnamed Document';
    
    const documentType = 'document_type' in mainDocument 
      ? mainDocument.document_type 
      : 'type' in mainDocument 
        ? mainDocument.type 
        : 'Document';
        
    return (
      <Alert className="bg-blue-50 border-blue-100">
        <div className="flex items-start">
          <FileText className="h-5 w-5 text-[#007bff] mr-3 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-[#004aad] mb-1">Main Document Ready For Analysis</h4>
            <AlertDescription className="text-gray-700">
              <span className="font-medium">{documentName}</span>
              <span className="text-gray-500 ml-2">({documentType})</span>
              <p className="mt-1 text-sm text-gray-600">
                Click the "Generate Goal Action Plan" button to analyze this document.
              </p>
            </AlertDescription>
          </div>
        </div>
      </Alert>
    );
  }

  // Only show this if no main document exists
  return (
    <Alert className="bg-blue-50 text-blue-800">
      <AlertCircle className="h-4 w-4 mr-2" />
      <AlertDescription>
        {message}
      </AlertDescription>
    </Alert>
  );
};
