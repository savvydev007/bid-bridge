
import React from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import ErrorAlert from './ErrorAlert';

interface AnalysisButtonProps {
  isLoading: boolean;
  onClick: () => Promise<void>;
  error: string | null;
}

const AnalysisButton: React.FC<AnalysisButtonProps> = ({
  isLoading,
  onClick,
  error
}) => {
  return (
    <div className="mt-6">
      {error && <ErrorAlert error={error} />}
      
      {isLoading && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">
            Analyzing your document and company profile...
          </p>
          <Progress 
            value={75} 
            className="h-2"
          />
        </div>
      )}

      <Button
        onClick={onClick}
        disabled={isLoading}
        className="w-full bg-[#004aad] hover:bg-[#003a8d] text-white py-3 h-auto"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Running SMARTMatch Analysis...
          </>
        ) : (
          'Run SMARTMatch Analysis'
        )}
      </Button>
    </div>
  );
};

export default AnalysisButton;
