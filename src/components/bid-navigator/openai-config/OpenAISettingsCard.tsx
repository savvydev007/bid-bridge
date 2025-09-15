
import React from 'react';
import { CardContent } from "@/components/ui/card";
import { ApiKeyInput } from './ApiKeyInput';
import { ApiConfigActions } from './ApiConfigActions';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface OpenAISettingsCardProps {
  isCheckingStatus: boolean;
  apiKey: string;
  setApiKey: (value: string) => void;
  isEnabled: boolean;
  keyValidated: boolean | null;
  isSaving: boolean;
  isTesting: boolean;
  handleSaveSettings: () => void;
  handleClearSettings: () => void;
  handleTestConnection: () => void;
  isMobile: boolean;
}

export const OpenAISettingsCard: React.FC<OpenAISettingsCardProps> = ({
  isCheckingStatus,
  apiKey,
  setApiKey,
  isEnabled,
  keyValidated,
  isSaving,
  isTesting,
  handleSaveSettings,
  handleClearSettings,
  handleTestConnection,
  isMobile
}) => {
  return (
    <CardContent className={`space-y-5 ${isMobile ? 'px-4 py-4' : 'pt-5'}`}>
      {isCheckingStatus ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-full bg-slate-800" />
          <Skeleton className="h-8 w-full bg-slate-800" />
          <div className="flex gap-3">
            <Skeleton className="h-10 w-1/2 bg-slate-800" />
            <Skeleton className="h-10 w-1/2 bg-slate-800" />
          </div>
        </div>
      ) : (
        <>
          <Alert className="bg-blue-900/30 border-blue-800 text-blue-100">
            <AlertCircle className="h-4 w-4 mr-2" />
            <AlertDescription>
              Add your OpenAI API key to enable AI features in the Goal Action Plan.
            </AlertDescription>
          </Alert>
          
          <ApiKeyInput 
            apiKey={apiKey}
            onChange={setApiKey}
            isEnabled={isEnabled}
            keyValidated={keyValidated}
          />
          
          <ApiConfigActions 
            isEnabled={isEnabled}
            isSaving={isSaving}
            isTesting={isTesting}
            apiKey={apiKey}
            onClear={handleClearSettings}
            onSave={handleSaveSettings}
            onTest={handleTestConnection}
          />
        </>
      )}
    </CardContent>
  );
};

export default OpenAISettingsCard;
