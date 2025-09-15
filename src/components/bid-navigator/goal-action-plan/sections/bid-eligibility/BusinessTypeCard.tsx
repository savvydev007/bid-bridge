
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Building2, Tag } from 'lucide-react';
import { CategoryCardProps } from './types';

export const BusinessTypeCard: React.FC<CategoryCardProps> = ({ requirements }) => {
  return (
    <Card className="border-blue-100">
      <CardContent className="pt-6">
        <div className="flex items-start mb-4">
          <Building2 className="h-5 w-5 mr-2 text-[#004aad]" />
          <h3 className="text-md font-semibold text-[#004aad]">Business Classification & Size</h3>
        </div>
        
        {requirements.length > 0 ? (
          <div className="pl-7 space-y-3">
            {requirements.map((item) => (
              <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                <div className="flex items-center">
                  <Tag className="h-4 w-4 mr-1 text-[#007bff]" />
                  <span className="text-sm font-medium">{item.requirement}</span>
                </div>
                {item.details && item.details !== item.requirement && (
                  <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="pl-7 text-sm text-gray-500 italic">No business classification requirements specified.</p>
        )}
      </CardContent>
    </Card>
  );
};
