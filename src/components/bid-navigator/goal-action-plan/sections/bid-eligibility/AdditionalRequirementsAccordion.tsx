
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AdditionalRequirementsAccordionProps } from './types';

export const AdditionalRequirementsAccordion: React.FC<AdditionalRequirementsAccordionProps> = ({
  requirements,
  businessTypeIds,
  experienceIds,
  financialIds,
  certificationIds
}) => {
  const additionalRequirements = requirements.filter(item => 
    !businessTypeIds.includes(item.id) && 
    !experienceIds.includes(item.id) && 
    !financialIds.includes(item.id) && 
    !certificationIds.includes(item.id)
  );
  
  if (additionalRequirements.length === 0) {
    return null;
  }
  
  return (
    <Accordion type="single" collapsible className="border rounded-md">
      <AccordionItem value="additional-info">
        <AccordionTrigger className="px-4 py-2 text-sm font-medium">
          Additional Eligibility Requirements
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4">
          <div className="space-y-3">
            {additionalRequirements.map((item) => (
              <div key={item.id} className="border-l-2 border-gray-200 pl-3 py-1">
                <div className="text-sm font-medium">{item.category}</div>
                <p className="text-sm">{item.requirement}</p>
                {item.details && item.details !== item.requirement && (
                  <p className="text-sm text-gray-600 mt-1">{item.details}</p>
                )}
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
