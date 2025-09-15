
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { ApiKeyInput } from './ApiKeyInput';
import { ApiConfigActions } from './ApiConfigActions';
import { useOpenAISettings } from './useOpenAISettings';
import { Loader2 } from 'lucide-react';
import { useMediaQuery } from '@/hooks/use-media-query';

const OpenAISettings: React.FC = () => {
  const {
    apiKey,
    setApiKey,
    isEnabled,
    isSaving,
    isTesting,
    isCheckingStatus,
    keyValidated,
    handleSaveSettings,
    handleClearSettings,
    handleTestConnection
  } = useOpenAISettings();
  
  const isMobile = useMediaQuery('(max-width: 640px)');
  
  return (
    <Card className="w-full max-w-xl bg-slate-900 border-slate-800 shadow-xl">
      <CardContent className="pt-6 px-6 pb-4">
        {isCheckingStatus ? (
          <div className="flex justify-center items-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-[#007bff]" />
            <span className="ml-2 text-slate-300">Checking OpenAI configuration...</span>
          </div>
        ) : (
          <>
            <div className={`mb-4 ${isMobile ? 'text-sm' : ''}`}>
              {isEnabled ? (
                <div className="p-3 bg-green-900/20 border border-green-800 rounded-md text-green-400">
                  <p>
                    <span className="font-medium">OpenAI API is configured</span> - Your project is ready to use AI-powered features.
                  </p>
                </div>
              ) : (
                <div className="p-3 bg-amber-900/20 border border-amber-800 rounded-md text-amber-400">
                  <p>
                    <span className="font-medium">OpenAI API needs configuration</span> - Enter your API key to enable AI features.
                  </p>
                </div>
              )}
            </div>
            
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
            
            <div className="mt-4 pt-3 border-t border-slate-800">
              <p className={`text-slate-400 ${isMobile ? 'text-xs' : 'text-sm'}`}>
                Your OpenAI API key is stored securely in Supabase and is only used for processing your documents. Visit <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-[#007bff] hover:underline">OpenAI</a> to get an API key.
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default OpenAISettings;
