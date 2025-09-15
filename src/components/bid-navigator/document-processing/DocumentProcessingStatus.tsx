import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Clock, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { ProcessingStatus, ProcessingStatusInfo } from '@/hooks/use-document-processing';

interface DocumentProcessingStatusProps {
  status: ProcessingStatusInfo;
  fileName?: string;
}

const DocumentProcessingStatus: React.FC<DocumentProcessingStatusProps> = ({
  status,
  fileName
}) => {
  const getStatusIcon = (stepStatus: ProcessingStatus) => {
    switch (stepStatus) {
      case 'completed':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'started':
      case 'uploading':
      case 'validating':
      case 'claude_parsing':
      case 'gpt_extracting':
      case 'cleaning':
      case 'processing':
      case 'analyzing':
        if (status.status === stepStatus) {
          return <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />;
        }
        return status.progress >= getProgressForStep(stepStatus) 
          ? <CheckCircle className="h-5 w-5 text-green-500" /> 
          : <Clock className="h-5 w-5 text-gray-300" />;
      default:
        return <Clock className="h-5 w-5 text-gray-300" />;
    }
  };

  const getProgressForStep = (step: ProcessingStatus): number => {
    const progressMap: Record<ProcessingStatus, number> = {
      'idle': 0,
      'started': 0,
      'uploading': 10,
      'validating': 20,
      'claude_parsing': 40,
      'gpt_extracting': 70,
      'cleaning': 90,
      'processing': 50,
      'analyzing': 80,
      'completed': 100,
      'error': 0
    };
    return progressMap[step] || 0;
  };

  const getStepName = (step: ProcessingStatus): string => {
    const nameMap: Record<ProcessingStatus, string> = {
      'idle': 'Idle',
      'started': 'Starting Process',
      'uploading': 'Uploading Document',
      'validating': 'Validating Content',
      'claude_parsing': 'Analyzing with Claude AI',
      'gpt_extracting': 'Extracting Data with GPT-4o',
      'cleaning': 'Cleaning & Validating Data',
      'processing': 'Processing Document',
      'analyzing': 'Analyzing Content',
      'completed': 'Processing Complete',
      'error': 'Processing Error'
    };
    return nameMap[step] || 'Unknown Step';
  };

  const isActiveStep = (step: ProcessingStatus): boolean => {
    return status.status === step;
  };

  const isCompletedStep = (step: ProcessingStatus): boolean => {
    return status.progress >= getProgressForStep(step) && status.status !== 'error';
  };

  return (
    <Card className="w-full mt-4 overflow-hidden">
      <CardContent className="p-4">
        <div className="mb-4">
          <Progress value={status.status === 'error' ? 100 : status.progress} 
            className={`h-2 ${status.status === 'error' ? 'bg-red-100' : ''}`}
          />
        </div>

        {fileName && (
          <p className="text-sm text-gray-500 mb-4">
            Processing: <span className="font-medium">{fileName}</span>
          </p>
        )}

        <div className="space-y-3">
          {['uploading', 'processing', 'analyzing', 'completed'].map((step) => (
            <div key={step} className="flex items-center">
              <div className="mr-3">
                {getStatusIcon(step as ProcessingStatus)}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium
                  ${isActiveStep(step as ProcessingStatus) ? 'text-blue-600' : ''}
                  ${isCompletedStep(step as ProcessingStatus) ? 'text-green-600' : ''}
                  ${!isActiveStep(step as ProcessingStatus) && !isCompletedStep(step as ProcessingStatus) ? 'text-gray-500' : ''}
                `}>
                  {getStepName(step as ProcessingStatus)}
                </p>
              </div>
              {isActiveStep(step as ProcessingStatus) && (
                <div className="text-xs text-blue-500 animate-pulse">
                  In progress...
                </div>
              )}
            </div>
          ))}
        </div>

        {status.message && (
          <p className={`text-sm mt-4 ${status.status === 'error' ? 'text-red-600' : 'text-gray-600'}`}>
            {status.message}
          </p>
        )}

        {status.status === 'error' && status.error && (
          <div className="mt-3 p-3 bg-red-50 rounded-md border border-red-200">
            <p className="text-sm text-red-700">Error: {status.error}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DocumentProcessingStatus;
