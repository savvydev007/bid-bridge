
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { FileCheck } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

interface SmartSummaryNoDocumentProps {
  documentDeleted: boolean;
}

const SmartSummaryNoDocument: React.FC<SmartSummaryNoDocumentProps> = ({
  documentDeleted
}) => {
  return (
    <Card className="shadow-sm border border-gray-200">
      <CardContent className="p-6">
        <div className="text-center py-12">
          <FileCheck className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-medium text-gray-700 mb-2">
            {documentDeleted ? 'Document Deleted' : 'No Document Selected'}
          </h3>
          <p className="text-gray-500">
            {documentDeleted 
              ? 'The document was deleted. Smart summary analysis has been canceled.' 
              : 'Upload a document to generate a SMART Summary analysis.'}
          </p>
          {documentDeleted && (
            <Alert className="mt-4 bg-amber-50 border-amber-200">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <AlertDescription className="text-amber-700">
                The document you were analyzing has been deleted. Please upload a new document to continue.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartSummaryNoDocument;
