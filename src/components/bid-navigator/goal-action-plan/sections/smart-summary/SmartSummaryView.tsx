
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RefreshCw, Loader2 } from 'lucide-react';
import { FullSmartSummaryDocument } from '@/types/smart-summary';
import SmartSummaryDisplay from '@/components/bid-navigator/smart-summary/SmartSummaryDisplay';
import { SmartSummaryData } from '@/types/smart-summary';

interface SmartSummaryViewProps {
  isLoading: boolean;
  error: string | null;
  summaryData: SmartSummaryData | null;
  progress: number;
  statusMessage: string | null;
  currentCategory: string | null;
  mainDocument: FullSmartSummaryDocument | null;
  onRefresh: () => void;
  onCancel: () => void;
}

const SmartSummaryView: React.FC<SmartSummaryViewProps> = ({
  isLoading,
  error,
  summaryData,
  progress,
  statusMessage,
  currentCategory,
  mainDocument,
  onRefresh,
  onCancel
}) => {
  
  if (error) {
    return (
      <Card className="border border-red-200 shadow-sm">
        <CardContent className="p-6">
          <div className="text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <Button 
              variant="outline" 
              onClick={onRefresh}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isLoading) {
    return (
      <Card className="border border-blue-100 shadow-sm">
        <CardContent className="p-6">
          <div className="text-center">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-blue-500" />
            <p className="mb-2">{statusMessage || "Processing document..."}</p>
            <p className="text-sm text-blue-600">
              {currentCategory ? `Processing: ${currentCategory}` : "Analyzing document"} ({progress}%)
            </p>
            <Button 
              variant="ghost"
              size="sm"
              onClick={onCancel}
              className="mt-4"
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!summaryData || Object.keys(summaryData).length === 0) {
    return (
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="text-center py-8">
            <p className="mb-4 text-gray-500">No summary data available.</p>
            <Button 
              onClick={onRefresh}
              className="flex items-center gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Generate Summary
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // We have summary data, pass it to the display component
  return (
    <div className="space-y-4">
      <div className="flex justify-end mb-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={onRefresh}
          className="flex items-center gap-1"
        >
          <RefreshCw className="h-3 w-3" />
          Refresh
        </Button>
      </div>
      
      <SmartSummaryDisplay 
        documentId={mainDocument?.id || ""}
        data={summaryData} 
        document={mainDocument} 
        isLoading={isLoading}
      />
    </div>
  );
};

export default SmartSummaryView;
