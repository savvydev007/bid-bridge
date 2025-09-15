
import React from 'react';
import { CheckCircle, ExternalLink } from 'lucide-react';

interface RecommendationsSectionProps {
  recommendations: string[];
}

const RecommendationsSection: React.FC<RecommendationsSectionProps> = ({ recommendations }) => {
  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-[#004aad] mb-4">Recommendations</h3>
      <ul className="space-y-3">
        {recommendations.map((recommendation, index) => (
          <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-green-50 border border-green-100">
            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-gray-700">{recommendation}</p>
              <button className="mt-2 text-xs font-medium text-[#007bff] flex items-center hover:underline">
                Learn more <ExternalLink className="h-3 w-3 ml-1" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecommendationsSection;
