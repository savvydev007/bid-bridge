
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle } from 'lucide-react';
import { ClarificationProcessItem } from './types';

interface ResponseMethodsCardProps {
  methods: ClarificationProcessItem[];
}

export const ResponseMethodsCard: React.FC<ResponseMethodsCardProps> = ({ methods }) => {
  return (
    <Card className="border-blue-100">
      <CardContent className="pt-6">
        <div className="flex items-start mb-4">
          <MessageCircle className="h-5 w-5 mr-2 text-[#004aad]" />
          <h3 className="text-md font-semibold text-[#004aad]">Response Methods</h3>
        </div>
        
        {methods.length > 0 ? (
          <div className="pl-7 space-y-3">
            {methods.map((item: ClarificationProcessItem) => (
              <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                <p className="text-sm">{item.details}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="pl-7 text-sm text-gray-500 italic">No response method information specified.</p>
        )}
      </CardContent>
    </Card>
  );
};
