
import React from 'react';
import { CardTitle, CardDescription, CardHeader } from "@/components/ui/card";
import { Shield, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from '@/hooks/use-media-query';

interface ApiConfigHeaderProps {
  title: string;
  description: string;
  docsUrl?: string;
}

export const ApiConfigHeader: React.FC<ApiConfigHeaderProps> = ({ 
  title, 
  description, 
  docsUrl 
}) => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  
  return (
    <CardHeader className={`pb-4 border-b border-slate-800 ${isMobile ? 'px-4 py-4' : ''}`}>
      <div className="flex items-center justify-between">
        <CardTitle className={`text-white flex items-center ${isMobile ? 'text-lg' : ''}`}>
          <Shield className={`${isMobile ? 'h-4 w-4' : 'h-5 w-5'} mr-2 text-[#004aad]`} />
          {title}
        </CardTitle>
        {docsUrl && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-slate-400 hover:text-white hover:bg-slate-800"
            onClick={() => window.open(docsUrl, '_blank')}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        )}
      </div>
      <CardDescription className={`text-slate-400 ${isMobile ? 'text-xs mt-1' : ''}`}>
        {description}
        {docsUrl && (
          <a href={docsUrl} target="_blank" rel="noopener noreferrer" className="text-[#007bff] hover:underline ml-1">
            Docs
          </a>
        )}
      </CardDescription>
    </CardHeader>
  );
};
