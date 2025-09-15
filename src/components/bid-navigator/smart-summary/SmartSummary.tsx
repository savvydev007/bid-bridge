
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

const SmartSummary: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Smart Summary</h2>
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-gray-500">
              Select a document from the Document Upload tab to generate a smart summary.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SmartSummary;
