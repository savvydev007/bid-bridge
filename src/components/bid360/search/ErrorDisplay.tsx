
import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, AlertTriangle } from 'lucide-react';

interface ErrorDisplayProps {
  error: string | null;
  warnings?: string[];
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error, warnings = [] }) => {
  if (!error && (!warnings || warnings.length === 0)) return null;
  
  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {warnings && warnings.length > 0 && (
        <Alert variant="default" className="bg-amber-50 border-amber-200">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <AlertTitle className="text-amber-800">Important Notice</AlertTitle>
          <AlertDescription className="text-amber-700">
            {warnings.map((warning, index) => (
              <p key={index} className="mb-1">{warning}</p>
            ))}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default ErrorDisplay;
