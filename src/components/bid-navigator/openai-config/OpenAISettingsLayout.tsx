
import React from 'react';
import { Card } from "@/components/ui/card";
import { ApiConfigHeader } from './ApiConfigHeader';
import OpenAISettingsCard from './OpenAISettingsCard';
import { useOpenAISettings } from './useOpenAISettings';
import { useIsMobile } from '@/hooks/use-mobile';

export const OpenAISettingsLayout: React.FC = () => {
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
  
  const isMobile = useIsMobile();

  return (
    <Card className={`mx-auto bg-slate-900 border-slate-800 shadow-lg ${isMobile ? 'w-full' : 'max-w-md'}`}>
      <ApiConfigHeader 
        title="OpenAI API Configuration"
        description="Your API key is securely stored and used for document analysis."
        docsUrl="https://platform.openai.com/docs"
      />
      
      <OpenAISettingsCard
        isCheckingStatus={isCheckingStatus}
        apiKey={apiKey}
        setApiKey={setApiKey}
        isEnabled={isEnabled}
        keyValidated={keyValidated}
        isSaving={isSaving}
        isTesting={isTesting}
        handleSaveSettings={handleSaveSettings}
        handleClearSettings={handleClearSettings}
        handleTestConnection={handleTestConnection}
        isMobile={isMobile}
      />
    </Card>
  );
};

export default OpenAISettingsLayout;
