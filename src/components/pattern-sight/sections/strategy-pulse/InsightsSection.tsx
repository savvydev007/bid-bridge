
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, TrendingUp, AlertTriangle, Target, Info, Clock, BarChart3, Users, Wrench, Calendar } from 'lucide-react';
import { AIInsight } from './types';

interface InsightsSectionProps {
  insights: AIInsight[];
}

const InsightsSection: React.FC<InsightsSectionProps> = ({ insights }) => {
  const getInsightIcon = (type: string, title: string) => {
    // Custom icons based on insight content
    if (title.includes('Timeline') || title.includes('Lead Time')) return <Clock className="h-4 w-4 text-orange-600" />;
    if (title.includes('Volume') || title.includes('Activity')) return <BarChart3 className="h-4 w-4 text-blue-600" />;
    if (title.includes('Market') || title.includes('Industry')) return <Users className="h-4 w-4 text-purple-600" />;
    if (title.includes('Deadline') || title.includes('Time for')) return <Calendar className="h-4 w-4 text-red-600" />;
    if (title.includes('Next') || type === 'opportunity') return <Wrench className="h-4 w-4 text-green-600" />;
    
    // Default icons by type
    switch (type) {
      case 'success':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-orange-600" />;
      case 'opportunity':
        return <Target className="h-4 w-4 text-blue-600" />;
      default:
        return <Info className="h-4 w-4 text-gray-600" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-orange-50 border-orange-200';
      case 'opportunity':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600 bg-green-100';
    if (confidence >= 60) return 'text-blue-600 bg-blue-100';
    return 'text-orange-600 bg-orange-100';
  };

  if (insights.length === 0) {
    return (
      <div>
        <h3 className="text-base font-medium text-[#004aad] mb-3">AI-Powered Insights</h3>
        <div className="border rounded-md p-6 shadow-sm bg-gray-50 text-center">
          <Lightbulb className="h-8 w-8 text-gray-400 mb-3 mx-auto" />
          <p className="text-gray-600 text-sm">
            Add more project outcomes with detailed feedback to unlock AI-powered strategic insights.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-base font-medium text-[#004aad] mb-3">AI-Powered Insights</h3>
      <div className="space-y-4">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className={`border rounded-lg p-4 shadow-sm ${getInsightColor(insight.type)}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {getInsightIcon(insight.type, insight.title)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900 text-sm">{insight.title}</h4>
                  <Badge 
                    className={`text-xs px-2 py-1 ${getConfidenceColor(insight.confidence)}`}
                  >
                    {insight.confidence}% confidence
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                  {insight.description}
                </p>
                
                {insight.relatedProjects.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-gray-600">Related projects:</p>
                    <div className="flex flex-wrap gap-1">
                      {insight.relatedProjects.map((project, index) => (
                        <Badge key={index} variant="outline" className="text-xs bg-white">
                          {project}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSection;
