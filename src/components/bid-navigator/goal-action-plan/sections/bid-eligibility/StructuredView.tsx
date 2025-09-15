
import React from 'react';
import { BusinessTypeCard } from './BusinessTypeCard';
import { ExperienceCard } from './ExperienceCard';
import { FinancialCard } from './FinancialCard';
import { CertificationCard } from './CertificationCard';
import { AdditionalRequirementsAccordionProps, StructuredViewProps } from './types';
import { AdditionalRequirementsAccordion } from './AdditionalRequirementsAccordion';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, Wrench } from 'lucide-react';

export const StructuredView: React.FC<StructuredViewProps> = ({ bidEligibility }) => {
  if (!bidEligibility || bidEligibility.length === 0) {
    return (
      <div className="text-center p-4 text-gray-500 italic">
        No bid eligibility information available.
      </div>
    );
  }
  
  // Group eligibility items by category
  const businessTypeRequirements = bidEligibility.filter((item) => 
    (item.category || '').toLowerCase().includes('business') || 
    (item.category || '').toLowerCase().includes('size') ||
    (item.category || '').toLowerCase().includes('socioeconomic') ||
    (item.category || '').toLowerCase().includes('small')
  );
  
  const experienceRequirements = bidEligibility.filter((item) => 
    (item.category || '').toLowerCase().includes('experience') || 
    (item.category || '').toLowerCase().includes('past performance') ||
    (item.category || '').toLowerCase().includes('track record')
  );
  
  const financialRequirements = bidEligibility.filter((item) => 
    (item.category || '').toLowerCase().includes('financial') || 
    (item.category || '').toLowerCase().includes('insurance') ||
    (item.category || '').toLowerCase().includes('bonding') ||
    (item.category || '').toLowerCase().includes('bond')
  );
  
  const certificationRequirements = bidEligibility.filter((item) => 
    (item.category || '').toLowerCase().includes('certification') || 
    (item.category || '').toLowerCase().includes('license') ||
    (item.category || '').toLowerCase().includes('clearance')
  );
  
  const serviceDeliveryRequirements = bidEligibility.filter((item) => 
    (item.category || '').toLowerCase().includes('service delivery') || 
    (item.category || '').toLowerCase().includes('remote') ||
    (item.category || '').toLowerCase().includes('on-site') ||
    (item.category || '').toLowerCase().includes('location')
  );
  
  const specialItemsRequirements = bidEligibility.filter((item) => 
    (item.category || '').toLowerCase().includes('special items') || 
    (item.category || '').toLowerCase().includes('tools') ||
    (item.category || '').toLowerCase().includes('equipment') ||
    (item.category || '').toLowerCase().includes('materials')
  );
  
  const businessTypeIds = businessTypeRequirements.map(item => item.id);
  const experienceIds = experienceRequirements.map(item => item.id);
  const financialIds = financialRequirements.map(item => item.id);
  const certificationIds = certificationRequirements.map(item => item.id);
  const serviceDeliveryIds = serviceDeliveryRequirements.map(item => item.id);
  const specialItemsIds = specialItemsRequirements.map(item => item.id);

  return (
    <div className="space-y-6">
      <BusinessTypeCard requirements={businessTypeRequirements} />
      <ExperienceCard requirements={experienceRequirements} />
      <FinancialCard requirements={financialRequirements} />
      <CertificationCard requirements={certificationRequirements} />
      
      {/* Service Delivery Requirements */}
      {serviceDeliveryRequirements.length > 0 && (
        <Card className="border-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start mb-4">
              <Clock className="h-5 w-5 mr-2 text-[#004aad]" />
              <h3 className="text-md font-semibold text-[#004aad]">Service Delivery Requirements</h3>
            </div>
            
            <div className="pl-7 space-y-3">
              {serviceDeliveryRequirements.map((item) => (
                <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                  <div className="text-sm font-medium">{item.requirement}</div>
                  {item.details && item.details !== item.requirement && (
                    <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Special Items & Tools */}
      {specialItemsRequirements.length > 0 && (
        <Card className="border-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start mb-4">
              <Wrench className="h-5 w-5 mr-2 text-[#004aad]" />
              <h3 className="text-md font-semibold text-[#004aad]">Special Items & Tools</h3>
            </div>
            
            <div className="pl-7 space-y-3">
              {specialItemsRequirements.map((item) => (
                <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                  <div className="text-sm font-medium">{item.requirement}</div>
                  {item.details && item.details !== item.requirement && (
                    <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Other Requirements */}
      <AdditionalRequirementsAccordion 
        requirements={bidEligibility}
        businessTypeIds={businessTypeIds}
        experienceIds={experienceIds}
        financialIds={financialIds}
        certificationIds={[...certificationIds, ...serviceDeliveryIds, ...specialItemsIds]}
      />
    </div>
  );
};
