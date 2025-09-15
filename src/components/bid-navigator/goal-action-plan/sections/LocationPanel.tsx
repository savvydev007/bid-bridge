
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { SectionProps } from '../types';
import { Badge } from '@/components/ui/badge';
import { SectionField } from './SolicitationDetailsSection';

const LocationPanel: React.FC<SectionProps> = ({ 
  sectionData, 
  isLoading,
  canEdit,
  onRefreshSection
}) => {
  // Get location data from the updated structure
  const locationData = sectionData?.locationServiceArea || sectionData?.solicitation?.locationServiceArea || {};
  
  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <p>Loading location details...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Location & Service Area</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SectionField 
              label="Delivery Service Location" 
              field={locationData.deliveryServiceLocation} 
            />
            <SectionField 
              label="Exact Service Address/Region" 
              field={locationData.exactServiceAddressOrRegion} 
            />
            <SectionField 
              label="Service Location Details" 
              field={locationData.serviceLocationDetails} 
            />
            <SectionField 
              label="Remote vs In-Person Requirements" 
              field={locationData.remoteVsInPersonServiceRequirements} 
              badge={true}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LocationPanel;
