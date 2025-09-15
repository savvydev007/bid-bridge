
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Shield } from 'lucide-react';
import SecurityClearanceSection from '../../clearances/SecurityClearanceSection';

interface SecurityClearanceAccordionProps {
  teamMemberId: string | null;
}

const SecurityClearanceAccordion: React.FC<SecurityClearanceAccordionProps> = ({ teamMemberId }) => {
  return (
    <Accordion type="single" collapsible className="w-full mt-6">
      <AccordionItem value="security-clearance">
        <AccordionTrigger className="py-4 flex items-center">
          <div className="flex items-center">
            <Shield className="w-5 h-5 mr-2 text-[#004aad]" />
            <span className="text-lg font-medium">Additional Security Clearance Details</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="pt-4">
          <div className="text-gray-500">
            {teamMemberId ? 
              <SecurityClearanceSection teamMemberId={teamMemberId} inBasicInfo={true} /> : 
              "Save the basic information first to add additional security clearance details."
            }
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default SecurityClearanceAccordion;
