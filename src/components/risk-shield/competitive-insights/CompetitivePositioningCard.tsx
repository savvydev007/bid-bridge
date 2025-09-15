
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

interface ComparisonItem {
  category: string;
  yourScore: number;
  competitorAvg: number;
}

interface CompetitivePositioningCardProps {
  items: ComparisonItem[];
}

const CompetitivePositioningCard: React.FC<CompetitivePositioningCardProps> = ({ items }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Competitive Positioning</CardTitle>
        <CardDescription>How your bids compare to competitors in key areas</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {items.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{item.category}</span>
                <div className="flex gap-6 items-center">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#004aad]"></span>
                    <span className="text-sm">You: {item.yourScore}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-gray-400"></span>
                    <span className="text-sm">Competitors: {item.competitorAvg}%</span>
                  </div>
                </div>
              </div>
              <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-gray-400 rounded-full" 
                  style={{ width: `${item.competitorAvg}%` }}
                ></div>
                <div 
                  className="absolute top-0 left-0 h-full bg-[#004aad] rounded-full" 
                  style={{ width: `${item.yourScore}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CompetitivePositioningCard;
