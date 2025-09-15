
import React from 'react';
import { Button } from "@/components/ui/button";
import { useMediaQuery } from '@/hooks/use-media-query';
import { Loader2 } from 'lucide-react';

interface ApiConfigActionsProps {
  isEnabled: boolean;
  isSaving: boolean;
  isTesting: boolean;
  apiKey: string;
  onClear: () => void;
  onSave: () => void;
  onTest: () => void;
}

export const ApiConfigActions: React.FC<ApiConfigActionsProps> = ({
  isEnabled,
  isSaving,
  isTesting,
  apiKey,
  onClear,
  onSave,
  onTest
}) => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const isKeyMasked = apiKey === '•'.repeat(32);
  
  return (
    <>
      <div className={`flex ${isMobile ? 'flex-col' : 'justify-between'} pt-4 gap-3`}>
        <Button
          onClick={onClear}
          variant="outline"
          size={isMobile ? "sm" : "default"}
          disabled={isSaving || (!isEnabled && apiKey.length === 0)}
          className={`border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white ${isMobile ? 'w-full' : ''}`}
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : null}
          Remove Key
        </Button>
        <Button
          onClick={onSave}
          disabled={isSaving || apiKey.length < 10 || isKeyMasked}
          size={isMobile ? "sm" : "default"}
          className={`bg-[#007bff] hover:bg-[#0056b3] text-white ${isMobile ? 'w-full' : ''}`}
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : null}
          {isSaving ? 'Saving...' : 'Save Key'}
        </Button>
      </div>
      
      <div className="flex justify-center pt-2">
        <Button
          onClick={onTest}
          variant="ghost"
          size={isMobile ? "sm" : "default"}
          disabled={isTesting || !isEnabled}
          className={`text-slate-400 hover:text-white hover:bg-transparent ${isMobile ? 'text-xs' : 'text-sm'}`}
        >
          {isTesting ? (
            <Loader2 className="h-3 w-3 mr-2 animate-spin" />
          ) : null}
          {isTesting ? 'Testing...' : 'Test connection'}
        </Button>
      </div>
    </>
  );
};
