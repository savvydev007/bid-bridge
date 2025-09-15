
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileCheck, RefreshCw, Loader2 } from 'lucide-react';

interface SmartSummaryEmptyStateProps {
  onGenerateSummary: () => void;
  isGenerating: boolean;
  isGenerated: boolean;
}

const SmartSummaryEmptyState: React.FC<SmartSummaryEmptyStateProps> = ({
  onGenerateSummary,
  isGenerating,
  isGenerated
}) => {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-6 text-center">
        <div className="py-12">
          <FileCheck className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-medium text-gray-700 mb-2">No Summary Available</h3>
          <p className="text-gray-500 mb-4">
            {isGenerated 
              ? "Summary generation completed but no data was found." 
              : "Document uploaded but summary has not been generated."}
          </p>
          <Button onClick={onGenerateSummary} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="animate-spin h-4 w-4 mr-2" />
                Generating...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4 mr-2" />
                Generate Summary
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartSummaryEmptyState;
