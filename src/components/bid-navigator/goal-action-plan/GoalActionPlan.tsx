
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Target } from 'lucide-react';

const GoalActionPlan: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Goal Action Plan</h2>
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Target className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium mb-2">Generate Your Goal Action Plan</h3>
            <p className="text-gray-500 max-w-md">
              Upload your documents and analyze them to generate a comprehensive Goal Action Plan.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GoalActionPlan;
