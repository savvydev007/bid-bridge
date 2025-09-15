
import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSamGov } from '@/hooks/use-sam-gov';
import { SamGovOpportunity } from './sam-gov-types';

interface SamGovIntegrationProps {
  onOpportunitySelect?: (opportunity: SamGovOpportunity) => void;
}

const SamGovIntegration: React.FC<SamGovIntegrationProps> = ({ onOpportunitySelect }) => {
  const { isLoading } = useSamGov();
  
  // Simplified component that just displays SAM.gov information
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold text-[#004aad]">SAM.gov Opportunities</CardTitle>
          <CardDescription>
            Find active federal opportunities on SAM.gov
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-4">
            <p className="text-gray-700 mb-4">
              SAM.gov (System for Award Management) is the official U.S. government website 
              for finding and applying to federal contract opportunities.
            </p>
            <Button 
              onClick={() => window.open('https://sam.gov/content/opportunities', '_blank')}
              className="bg-[#007bff] hover:bg-[#0056b3]"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Browse SAM.gov Opportunities
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SamGovIntegration;
