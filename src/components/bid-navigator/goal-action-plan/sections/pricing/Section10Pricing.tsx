
import React, { useState } from 'react';
import { GapSectionBase } from '../GapSectionBase';
import { SectionProps } from '../types';
import { ViewToggleButtons } from './ViewToggleButtons';
import { StructuredView } from './StructuredView';
import { TextView } from './TextView';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { PricingInfoItem } from '../../types';

export const Section10Pricing: React.FC<SectionProps> = ({ 
  sectionData, 
  isLoading = false, 
  canEdit = false,
  onRefreshSection,
  onPopulateSection
}) => {
  const [viewMode, setViewMode] = useState<'structured' | 'text'>('structured');
  
  const handleRefresh = async () => {
    if (onRefreshSection) {
      await onRefreshSection('10_pricing');
    } else if (onPopulateSection) {
      await onPopulateSection();
    }
  };

  // Extract pricing info data from sectionData
  const pricingInfo: PricingInfoItem[] = sectionData?.pricingInfo || [];
  
  return (
    <GapSectionBase
      title="Pricing & Cost Breakdown"
      sectionNumber={10}
      customContent={
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-2">
            {pricingInfo.length > 0 && (
              <ViewToggleButtons 
                view={viewMode} 
                setView={setViewMode} 
              />
            )}
            
            {canEdit && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleRefresh}
                className="text-sm text-[#004aad] border-[#004aad] hover:bg-blue-50"
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Refresh
              </Button>
            )}
          </div>
          
          {pricingInfo.length === 0 ? (
            <div className="p-4 bg-gray-50 rounded-md text-gray-500 text-center">
              <p>No pricing information available.</p>
              {canEdit && (
                <Button 
                  variant="link" 
                  size="sm" 
                  onClick={handleRefresh}
                  className="mt-2 text-[#004aad]"
                >
                  Generate pricing information
                </Button>
              )}
            </div>
          ) : viewMode === 'structured' ? (
            <StructuredView pricingInfo={pricingInfo} isLoading={isLoading} />
          ) : (
            <TextView pricingInfo={pricingInfo} isLoading={isLoading} />
          )}
        </div>
      }
      isLoading={isLoading}
    />
  );
};
