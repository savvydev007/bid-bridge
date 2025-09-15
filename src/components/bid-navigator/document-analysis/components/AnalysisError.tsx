
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AnalysisErrorProps {
  error: string;
  onRetry: () => void;
  isAnalyzing: boolean;
}

const AnalysisError: React.FC<AnalysisErrorProps> = ({ error, onRetry, isAnalyzing }) => {
  return (
    <Card className="border border-gray-200 rounded-lg mt-4">
      <CardContent className="p-6">
        <div className="py-8 text-center">
          <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <p className="text-gray-700">Error analyzing document</p>
          <p className="text-gray-500 text-sm mt-2">{error}</p>
          <Button 
            onClick={onRetry} 
            variant="outline" 
            className="mt-4"
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalysisError;
