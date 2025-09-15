
import React from 'react';
import { FinancialOverviewItem } from './types';
import { PaymentStructureCard } from './PaymentStructureCard';
import { ContractTermsCard } from './ContractTermsCard';
import { BondingSecurityCard } from './BondingSecurityCard';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger 
} from "@/components/ui/accordion";

interface StructuredViewProps {
  financialOverview: FinancialOverviewItem[];
}

export const StructuredView: React.FC<StructuredViewProps> = ({ financialOverview }) => {
  // Filter items by category
  const paymentItems = financialOverview.filter(item => 
    item.category === 'Payment Structure' || 
    item.category === 'Payment Terms' ||
    item.category === 'Invoice'
  );
  
  const contractItems = financialOverview.filter(item => 
    item.category === 'Contract Terms' || 
    item.category === 'Compliance' ||
    item.category === 'LPTA' ||
    item.category === 'Budget'
  );
  
  const bondingItems = financialOverview.filter(item => 
    item.category === 'Bonding' || 
    item.category === 'Performance Security' ||
    item.category === 'Bid Bond'
  );
  
  // Additional categories
  const buyTermsItems = financialOverview.filter(item => 
    item.category === 'Buy American' || 
    item.category === 'Reimbursement' ||
    item.category === 'Penalties'
  );
  
  const costItems = financialOverview.filter(item => 
    item.category === 'Travel Expenses' || 
    item.category === 'Material Costs' ||
    item.category === 'Administrative'
  );
  
  const auditItems = financialOverview.filter(item => 
    item.category === 'Financial Reporting' || 
    item.category === 'Audit Terms'
  );

  return (
    <div className="space-y-4">
      <PaymentStructureCard items={paymentItems} />
      <ContractTermsCard items={contractItems} />
      <BondingSecurityCard items={bondingItems} />
      
      <Accordion type="single" collapsible className="w-full bg-white rounded-md border">
        <AccordionItem value="additional-terms">
          <AccordionTrigger className="px-4 text-[#004aad] hover:no-underline hover:bg-blue-50">
            Additional Financial Terms
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-2 pb-4">
            <div className="space-y-4">
              {buyTermsItems.length > 0 && (
                <div className="border-l-2 border-blue-100 pl-3">
                  <h4 className="text-sm font-medium mb-2">Buy Terms & Reimbursement</h4>
                  {buyTermsItems.map(item => (
                    <div key={item.id} className="mb-2">
                      <p className="text-sm text-gray-600">{item.subcategory || item.category}: {item.details}</p>
                    </div>
                  ))}
                </div>
              )}
              
              {costItems.length > 0 && (
                <div className="border-l-2 border-blue-100 pl-3">
                  <h4 className="text-sm font-medium mb-2">Cost Reimbursement & Allowances</h4>
                  {costItems.map(item => (
                    <div key={item.id} className="mb-2">
                      <p className="text-sm text-gray-600">{item.subcategory || item.category}: {item.details}</p>
                    </div>
                  ))}
                </div>
              )}
              
              {auditItems.length > 0 && (
                <div className="border-l-2 border-blue-100 pl-3">
                  <h4 className="text-sm font-medium mb-2">Financial Audit & Reporting</h4>
                  {auditItems.map(item => (
                    <div key={item.id} className="mb-2">
                      <p className="text-sm text-gray-600">{item.subcategory || item.category}: {item.details}</p>
                    </div>
                  ))}
                </div>
              )}
              
              {buyTermsItems.length === 0 && costItems.length === 0 && auditItems.length === 0 && (
                <p className="text-sm text-gray-500 italic">No additional financial terms specified.</p>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
