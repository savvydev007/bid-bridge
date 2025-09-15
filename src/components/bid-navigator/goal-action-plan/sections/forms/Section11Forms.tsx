
import React, { useState } from 'react';
import { SectionProps } from '../../types';
import { ViewToggleButtons } from './ViewToggleButtons';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

export const Section11Forms: React.FC<SectionProps> = ({ 
  sectionData, 
  isLoading, 
  canEdit,
  onPopulateSection
}) => {
  const [viewMode, setViewMode] = useState<'structured' | 'text'>('structured');
  
  if (isLoading) {
    return <div className="text-gray-500 italic">Loading forms information...</div>;
  }
  
  const requiredForms = sectionData?.requiredForms || [];
  const hasData = requiredForms && requiredForms.length > 0;
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        {hasData && (
          <ViewToggleButtons 
            view={viewMode} 
            setView={setViewMode} 
          />
        )}
        
        {canEdit && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onPopulateSection}
            className="text-sm text-[#004aad] border-[#004aad] hover:bg-blue-50"
          >
            <RefreshCw className="h-3 w-3 mr-1" />
            Refresh
          </Button>
        )}
      </div>
      
      {!hasData ? (
        <div className="p-4 bg-gray-50 rounded-md text-gray-500 text-center">
          <p>No forms information available.</p>
          {canEdit && (
            <Button 
              variant="link" 
              size="sm" 
              onClick={onPopulateSection}
              className="mt-2 text-[#004aad]"
            >
              Generate forms information
            </Button>
          )}
        </div>
      ) : viewMode === 'structured' ? (
        <StructuredView requiredForms={requiredForms} />
      ) : (
        <TextView requiredForms={requiredForms} />
      )}
    </div>
  );
};
