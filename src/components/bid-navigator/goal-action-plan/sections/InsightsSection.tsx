
import React from 'react';
import { Lightbulb, TrendingUp, ListChecks } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface InsightsSectionProps {
  insightSummary: string;
  keyFindings: string[];
  nextSteps: string[];
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  insightSummary,
  keyFindings,
  nextSteps
}) => {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-start space-x-3">
          <div className="mt-1 p-2 bg-blue-100 rounded-full">
            <Lightbulb className="h-5 w-5 text-[#004aad]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#004aad]">AI-Generated Insights</h3>
            <p className="text-sm text-gray-600">Based on our analysis of your RFP document</p>
          </div>
        </div>
        
        <Card className="p-4 border border-blue-100 bg-blue-50">
          <p className="text-gray-700">{insightSummary}</p>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-[#007bff]" />
            <h4 className="font-semibold text-gray-800">Key Findings</h4>
          </div>
          <Card className="p-4 h-full">
            <ul className="space-y-2 list-disc pl-5">
              {keyFindings.map((finding, index) => (
                <li key={index} className="text-gray-700">{finding}</li>
              ))}
            </ul>
          </Card>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <ListChecks className="h-5 w-5 text-[#007bff]" />
            <h4 className="font-semibold text-gray-800">Recommended Next Steps</h4>
          </div>
          <Card className="p-4 h-full">
            <ul className="space-y-2 list-disc pl-5">
              {nextSteps.map((step, index) => (
                <li key={index} className="text-gray-700">{step}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InsightsSection;
