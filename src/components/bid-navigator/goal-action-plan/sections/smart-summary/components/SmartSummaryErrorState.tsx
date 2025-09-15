
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface SmartSummaryErrorStateProps {
  error: string;
  onRetry: () => void;
  isRetrying: boolean;
}

const SmartSummaryErrorState: React.FC<SmartSummaryErrorStateProps> = ({
  error,
  onRetry,
  isRetrying
}) => {
  return (
    <Card className="shadow-sm border border-red-200">
      <CardContent className="p-6">
        <Alert className="bg-red-50 border-red-200 mb-4">
          <AlertCircle className="h-5 w-5 text-red-600" />
          <AlertDescription className="text-red-700">
            {error}
          </AlertDescription>
        </Alert>
        
        <div className="flex justify-end mt-4">
          <Button 
            variant="outline" 
            onClick={onRetry}
            className="flex items-center"
            disabled={isRetrying}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            {isRetrying ? 'Trying Again...' : 'Try Again'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartSummaryErrorState;
