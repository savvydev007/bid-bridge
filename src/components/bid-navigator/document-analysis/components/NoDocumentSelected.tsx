
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { FileText } from 'lucide-react';

const NoDocumentSelected: React.FC = () => {
  return (
    <Card className="border border-gray-200 rounded-lg mt-4">
      <CardContent className="p-6">
        <div className="py-8 text-center">
          <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Please upload and select a document to analyze</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default NoDocumentSelected;
