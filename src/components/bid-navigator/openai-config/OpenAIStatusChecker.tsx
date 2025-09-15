
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';
import { testOpenAIConnection } from '../goal-action-plan/utils/openAIUtils';
import { Spinner } from '@/components/ui/spinner';

interface OpenAIStatusCheckerProps {
  onStatusChange?: (isConfigured: boolean) => void;
}

const OpenAIStatusChecker: React.FC<OpenAIStatusCheckerProps> = ({ onStatusChange }) => {
  const [isChecking, setIsChecking] = useState(false);
  const [isConfigured, setIsConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [responseMessage, setResponseMessage] = useState<string | null>(null);
  
  const checkStatus = async () => {
    setIsChecking(true);
    setError(null);
    
    try {
      // console.log('Testing OpenAI connection...');
      const { success, message, error } = await testOpenAIConnection();
      
      // console.log('OpenAI test result:', { success, message, error });
      
      setIsConfigured(success);
      setResponseMessage(message || null);
      setError(error || null);
      
      if (onStatusChange) {
        onStatusChange(success);
      }
    } catch (err: any) {
      console.error('Error checking OpenAI status:', err);
      setIsConfigured(false);
      setError(err.message || 'An error occurred checking OpenAI status');
    } finally {
      setIsChecking(false);
    }
  };
  
  useEffect(() => {
    checkStatus();
  }, []);
  
  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">OpenAI Status</h3>
            <Button 
              size="sm" 
              variant="outline" 
              onClick={checkStatus} 
              disabled={isChecking}
            >
              {isChecking ? (
                <Spinner className="h-4 w-4 mr-2" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              {isChecking ? 'Checking...' : 'Refresh'}
            </Button>
          </div>
          
          {isChecking ? (
            <div className="flex items-center text-gray-500">
              <Spinner className="h-5 w-5 mr-2" />
              Checking OpenAI configuration...
            </div>
          ) : isConfigured === true ? (
            <div className="flex items-center text-green-600">
              <CheckCircle className="h-5 w-5 mr-2" />
              OpenAI is properly configured
              {responseMessage && (
                <span className="ml-2 text-sm text-gray-500">({responseMessage})</span>
              )}
            </div>
          ) : isConfigured === false ? (
            <div className="flex items-center text-amber-500">
              <AlertCircle className="h-5 w-5 mr-2" />
              <div>
                <p>OpenAI is not properly configured</p>
                {error && <p className="text-sm text-red-500">{error}</p>}
              </div>
            </div>
          ) : (
            <div className="text-gray-500">Waiting for status check...</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default OpenAIStatusChecker;
