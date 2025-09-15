
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { FileText } from 'lucide-react';

const WizardEmptyState: React.FC = () => {
  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardContent className="p-6 text-center">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Proposal Sections Selected</h3>
        <p className="text-gray-600">
          Please select proposal sections in the customization above to begin building your responses.
        </p>
      </CardContent>
    </Card>
  );
};

export default WizardEmptyState;
