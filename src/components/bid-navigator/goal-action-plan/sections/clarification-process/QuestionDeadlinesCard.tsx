
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle } from 'lucide-react';
import { ClarificationProcessItem } from './types';

interface QuestionDeadlinesCardProps {
  deadlines: ClarificationProcessItem[];
}

export const QuestionDeadlinesCard: React.FC<QuestionDeadlinesCardProps> = ({ deadlines }) => {
  return (
    <Card className="border-blue-100">
      <CardContent className="pt-6">
        <div className="flex items-start mb-4">
          <MessageCircle className="h-5 w-5 mr-2 text-[#004aad]" />
          <h3 className="text-md font-semibold text-[#004aad]">Vendor Questions & Deadlines</h3>
        </div>
        
        {deadlines.length > 0 ? (
          <div className="pl-7 space-y-3">
            {deadlines.map((item: ClarificationProcessItem) => (
              <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                {item.deadline && (
                  <div className="text-sm font-medium">
                    <span>Deadline: {item.deadline}</span>
                  </div>
                )}
                <p className="text-sm mt-1">{item.details}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="pl-7 text-sm text-gray-500 italic">No question deadline information specified.</p>
        )}
      </CardContent>
    </Card>
  );
};
