
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, Info, Zap } from 'lucide-react';
import { Recommendation } from './types';

interface RecommendationsSectionProps {
  recommendations: Recommendation[];
}

const RecommendationsSection: React.FC<RecommendationsSectionProps> = ({ recommendations }) => {
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'medium': return <Info className="h-4 w-4 text-yellow-600" />;
      case 'low': return <CheckCircle className="h-4 w-4 text-green-600" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'process': return <Zap className="h-4 w-4" />;
      case 'skills': return <CheckCircle className="h-4 w-4" />;
      case 'strategy': return <AlertTriangle className="h-4 w-4" />;
      case 'communication': return <Info className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  if (recommendations.length === 0) {
    return (
      <div>
        <h3 className="text-base font-medium text-[#004aad] mb-2">AI Recommendations</h3>
        <Card className="p-4 text-center text-gray-500">
          More data needed to generate personalized recommendations
        </Card>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-base font-medium text-[#004aad] mb-3">AI Recommendations</h3>
      <div className="space-y-3">
        {recommendations.map((recommendation, index) => (
          <Card key={index} className="p-4 border border-gray-200">
            <div className="flex items-start space-x-3">
              <div className="mt-1">
                {getCategoryIcon(recommendation.category)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-sm">{recommendation.title}</h4>
                  <div className="flex items-center space-x-2">
                    <Badge className={`text-xs ${getPriorityColor(recommendation.priority)}`}>
                      {getPriorityIcon(recommendation.priority)}
                      <span className="ml-1">{recommendation.priority}</span>
                    </Badge>
                    <Badge variant="outline" className="text-xs capitalize">
                      {recommendation.category}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{recommendation.description}</p>
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-2">Action Items:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {recommendation.actionItems.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <span className="text-[#004aad] mr-2">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsSection;
