
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const ScenarioTagsCard: React.FC = () => {
  const tags = [
    "Deadline", "Scope", "Budget", "Compliance", 
    "Competition", "Federal", "State", "Technical"
  ];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-medium">Scenario Tags</CardTitle>
        <CardDescription>Browse by category</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <div 
              key={i} 
              className="px-3 py-1 bg-gray-100 rounded-full text-xs cursor-pointer hover:bg-[#004aad] hover:text-white transition-colors"
            >
              {tag}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ScenarioTagsCard;
