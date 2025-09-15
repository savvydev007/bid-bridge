
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ClarificationProcessItem } from './types';

interface AdditionalInfoAccordionProps {
  items: ClarificationProcessItem[];
  preBidIds: number[];
  questionIds: number[];
  responseIds: number[];
}

export const AdditionalInfoAccordion: React.FC<AdditionalInfoAccordionProps> = ({ 
  items, 
  preBidIds, 
  questionIds, 
  responseIds 
}) => {
  // Filter out items that are already displayed in other categories
  const additionalItems = items.filter(item => 
    !preBidIds.includes(item.id) && 
    !questionIds.includes(item.id) &&
    !responseIds.includes(item.id)
  );

  if (additionalItems.length === 0) {
    return null;
  }

  return (
    <Accordion type="single" collapsible className="border rounded-md">
      <AccordionItem value="additional-info">
        <AccordionTrigger className="px-4 py-2 text-sm font-medium">
          Additional Clarification Information
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4">
          <div className="space-y-3">
            {additionalItems.map((item: ClarificationProcessItem) => (
              <div key={item.id} className="border-l-2 border-gray-200 pl-3 py-1">
                <div className="text-sm font-medium">{item.process}</div>
                <p className="text-sm">{item.details}</p>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};
