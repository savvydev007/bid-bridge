
import React from 'react';
import { Card } from '@/components/ui/card';
import { BadgeCheck, Lightbulb } from 'lucide-react';

const GapInfoCard: React.FC = () => {
  return (
    <Card className="p-6 border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold text-[#004aad] mb-4">
        How the Goal Action Plan (GAP) Works
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
          <BadgeCheck className="h-5 w-5 text-[#007bff] mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-gray-700">Generate Your Goal Action Plan</p>
            <p className="text-sm text-gray-600">
              The GAP will analyze your documents to extract key solicitation details, including
              deadlines, requirements, and submission details
            </p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-[#007bff] mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-gray-700">Get Actionable Insights</p>
            <p className="text-sm text-gray-600">
              Turn complex documents into an organized, actionable response plan with 16 key sections
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default GapInfoCard;
