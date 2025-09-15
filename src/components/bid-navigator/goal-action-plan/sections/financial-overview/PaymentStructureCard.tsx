
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';
import { FinancialOverviewItem } from './types';

interface PaymentStructureCardProps {
  items: FinancialOverviewItem[];
}

export const PaymentStructureCard: React.FC<PaymentStructureCardProps> = ({ items }) => {
  return (
    <Card className="border-blue-100 mb-4">
      <CardContent className="pt-6">
        <div className="flex items-start mb-4">
          <DollarSign className="h-5 w-5 mr-2 text-[#004aad]" />
          <h3 className="text-md font-semibold text-[#004aad]">Payment Structure & Terms</h3>
        </div>
        
        {items.length > 0 ? (
          <div className="pl-7 space-y-3">
            {items.map((item: FinancialOverviewItem) => (
              <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                <div className="text-sm font-medium">{item.subcategory || item.category}</div>
                <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                {item.notes && <p className="text-xs mt-1 italic text-gray-500">{item.notes}</p>}
              </div>
            ))}
          </div>
        ) : (
          <p className="pl-7 text-sm text-gray-500 italic">No payment structure details specified.</p>
        )}
      </CardContent>
    </Card>
  );
};
