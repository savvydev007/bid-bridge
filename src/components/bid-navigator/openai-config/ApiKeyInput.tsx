
import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { useMediaQuery } from '@/hooks/use-media-query';
import { Button } from "@/components/ui/button";

interface ApiKeyInputProps {
  apiKey: string;
  onChange: (value: string) => void;
  isEnabled: boolean;
  keyValidated: boolean | null;
}

export const ApiKeyInput: React.FC<ApiKeyInputProps> = ({
  apiKey,
  onChange,
  isEnabled,
  keyValidated
}) => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [showKey, setShowKey] = useState(false);
  
  return (
    <div className="space-y-3">
      <Label 
        htmlFor="openai-key" 
        className={`text-slate-300 font-medium ${isMobile ? 'text-sm' : 'text-sm'}`}
      >
        OpenAI API Key
      </Label>
      <div className="relative">
        <Input
          id="openai-key"
          type={showKey ? "text" : "password"}
          placeholder="Enter your OpenAI API key"
          className={`bg-slate-800 border-slate-700 text-white focus:border-[#007bff] focus:ring-[#007bff]/20 pr-10 ${isMobile ? 'text-sm py-2' : ''}`}
          value={apiKey}
          onChange={(e) => onChange(e.target.value)}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white hover:bg-transparent"
          onClick={() => setShowKey(!showKey)}
        >
          {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </Button>
      </div>
      
      {keyValidated !== null && (
        <div className={`flex items-center mt-1 ${keyValidated ? 'text-green-500' : 'text-red-500'} ${isMobile ? 'text-xs' : 'text-sm'}`}>
          {keyValidated ? (
            <>
              <CheckCircle2 className={`${isMobile ? 'h-3 w-3' : 'h-4 w-4'} mr-1`} />
              <span>API key is valid</span>
            </>
          ) : (
            <>
              <AlertCircle className={`${isMobile ? 'h-3 w-3' : 'h-4 w-4'} mr-1`} />
              <span>API key is invalid or expired</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};
