
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { AlertCircle } from 'lucide-react';

interface PricingItem {
  description: string;
  category: string;
}

interface StructuredViewProps {
  pricingInfo?: PricingItem[];
  isLoading?: boolean;
}

export const StructuredView: React.FC<StructuredViewProps> = ({ 
  pricingInfo = [],
  isLoading = false
}) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full rounded-md" />
        <Skeleton className="h-20 w-full rounded-md" />
        <Skeleton className="h-20 w-full rounded-md" />
      </div>
    );
  }

  if (!pricingInfo || pricingInfo.length === 0) {
    return (
      <div className="p-4 border border-yellow-200 bg-yellow-50 rounded-md text-yellow-800">
        <div className="flex items-start">
          <AlertCircle className="h-5 w-5 mr-2 text-yellow-600 mt-0.5" />
          <div>
            <p className="font-medium">No pricing information found</p>
            <p className="text-sm mt-1">The document doesn't appear to contain clear pricing information.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {pricingInfo.map((item, index) => (
        <div key={index} className="p-4 border border-gray-200 rounded-md shadow-sm bg-white">
          <div className="flex justify-between items-start mb-2">
            <Badge 
              variant={item.category?.toLowerCase() === 'required' ? 'default' : 'outline'}
              className={
                item.category?.toLowerCase() === 'required' 
                  ? 'bg-[#004aad] text-white hover:bg-[#003a8d]' 
                  : 'border-blue-200 text-[#004aad]'
              }
            >
              {item.category || 'General'}
            </Badge>
          </div>
          <p className="text-gray-800">{item.description}</p>
        </div>
      ))}
    </div>
  );
};
