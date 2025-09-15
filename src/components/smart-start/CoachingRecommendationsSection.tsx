
import React from 'react';
import { MessageSquareText } from 'lucide-react';
import { TopicScore } from './utils/scoreAnalysis';

interface CoachingRecommendationsSectionProps {
  weakestTopics: TopicScore[];
}

const CoachingRecommendationsSection: React.FC<CoachingRecommendationsSectionProps> = ({
  weakestTopics
}) => {
  return (
    <div className="mt-6">
      <div className="bg-bidbridgeBlue/5 p-4 rounded-lg border border-bidbridgeBlue/10">
        <h3 className="font-semibold text-lg text-bidbridgeBlue flex items-center gap-2 mb-3">
          <MessageSquareText className="h-5 w-5" />
          Coaching Recommendations
        </h3>
        
        <div className="space-y-4">
          <div className="p-4 bg-white rounded-md border border-blue-100">
            <p className="text-gray-800 mb-3">
              Based on your assessment results, business coaching could significantly enhance your procurement readiness, competitive positioning, and overall bid success.
            </p>
            
            <p className="text-gray-700 mb-3">
              We offer a free 30-minute discovery call to discuss your areas for improvement.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-3 mb-3">
              <p className="text-sm italic text-gray-600">
                Note: This assessment is not a gold standard, but it is highly favorable to your success. It was developed based on over 25 years of industry experience.
              </p>
            </div>
            
            <p className="text-gray-700 text-sm mb-4">
              You are not required to schedule a coaching session and may continue using the platform freely. However, targeted coaching can accelerate your progress and increase your chances of winning government contracts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachingRecommendationsSection;
