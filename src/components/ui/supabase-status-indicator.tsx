
import React from 'react';
import { useSupabaseStatus } from '@/contexts/supabase-status/SupabaseStatusProvider';
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';

export const SupabaseStatusIndicator = () => {
  const { isConnected, isChecking, connectionError, refreshConnection } = useSupabaseStatus();
  
  return (
    <div className="flex items-center gap-2">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center">
              {isChecking ? (
                <Loader2 className="h-4 w-4 text-gray-500 animate-spin" />
              ) : isConnected ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-500" />
              )}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>
              {isChecking 
                ? 'Checking database connection...' 
                : isConnected 
                  ? 'Connected to database' 
                  : `Connection error: ${connectionError || 'Unknown error'}`
              }
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      
      {!isConnected && !isChecking && (
        <Button 
          variant="outline" 
          size="sm" 
          className="h-7 px-2 text-xs bg-red-50 hover:bg-red-100 border-red-200 text-red-600" 
          onClick={() => refreshConnection()}
        >
          Retry Connection
        </Button>
      )}
    </div>
  );
};
