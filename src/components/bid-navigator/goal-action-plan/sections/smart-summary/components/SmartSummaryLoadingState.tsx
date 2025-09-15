
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface SmartSummaryLoadingStateProps {
  progress: number;
  statusMessage: string | null;
  currentCategory: string | null;
  onCancel: () => void;
}

const SmartSummaryLoadingState: React.FC<SmartSummaryLoadingStateProps> = ({
  progress,
  statusMessage,
  currentCategory,
  onCancel
}) => {
  return (
    <Card className="shadow-sm border border-blue-100">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-medium text-blue-700 flex items-center">
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              Generating Smart Summary
            </h3>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onCancel} 
              className="text-blue-600 hover:text-blue-800"
            >
              Cancel
            </Button>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-blue-700">
              <span>{statusMessage || "Processing document..."}</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            {currentCategory && (
              <p className="text-xs text-blue-600 animate-pulse">
                Now processing: {currentCategory}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartSummaryLoadingState;
