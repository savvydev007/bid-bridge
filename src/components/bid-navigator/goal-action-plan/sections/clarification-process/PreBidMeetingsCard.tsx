
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, CalendarDays } from 'lucide-react';
import { ClarificationProcessItem } from './types';

interface PreBidMeetingsCardProps {
  meetings: ClarificationProcessItem[];
}

export const PreBidMeetingsCard: React.FC<PreBidMeetingsCardProps> = ({ meetings }) => {
  return (
    <Card className="border-blue-100">
      <CardContent className="pt-6">
        <div className="flex items-start mb-4">
          <Users className="h-5 w-5 mr-2 text-[#004aad]" />
          <h3 className="text-md font-semibold text-[#004aad]">Pre-Bid Meeting Details</h3>
        </div>
        
        {meetings.length > 0 ? (
          <div className="pl-7 space-y-3">
            {meetings.map((item: ClarificationProcessItem) => (
              <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                {item.deadline && (
                  <div className="text-sm font-medium flex items-center">
                    <CalendarDays className="h-4 w-4 mr-1 text-[#007bff]" />
                    <span>Date: {item.deadline}</span>
                  </div>
                )}
                <p className="text-sm mt-1">{item.details}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="pl-7 text-sm text-gray-500 italic">No pre-bid meeting information specified.</p>
        )}
      </CardContent>
    </Card>
  );
};
