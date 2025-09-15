
import React from 'react';
import { Gauge, TrendingUp } from 'lucide-react';

interface OverallScoreDisplayProps {
  score: number;
}

const OverallScoreDisplay: React.FC<OverallScoreDisplayProps> = ({ score }) => {
  // Helper function to get score color
  const getScoreColor = () => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  // Helper function to get score background color
  const getScoreBgColor = () => {
    if (score >= 80) return 'bg-green-50 border-green-100';
    if (score >= 60) return 'bg-yellow-50 border-yellow-100';
    return 'bg-red-50 border-red-100';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 rounded-full bg-[#007bff]/10 flex items-center justify-center mr-3">
          <Gauge className="h-5 w-5 text-[#007bff]" />
        </div>
        <h3 className="text-xl font-semibold text-[#004aad]">Overall Bid Score</h3>
      </div>
      
      <div className="flex items-center justify-center py-4">
        <div className="relative">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle
              className="text-gray-200"
              strokeWidth="10"
              stroke="currentColor"
              fill="transparent"
              r="60"
              cx="80"
              cy="80"
            />
            <circle
              className={getScoreColor()}
              strokeWidth="10"
              strokeDasharray="376.8"
              strokeDashoffset={376.8 - (376.8 * score) / 100}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r="60"
              cx="80"
              cy="80"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">{score}</span>
            <span className="text-sm text-gray-500">out of 100</span>
          </div>
        </div>
      </div>
      
      <div className={`mt-4 p-3 rounded-lg ${getScoreBgColor()} flex items-center`}>
        <TrendingUp className={`h-4 w-4 mr-2 ${getScoreColor()}`} />
        <p className="text-sm">
          {score >= 80 
            ? "Your bid is highly competitive. Great job!" 
            : score >= 60 
            ? "Your bid is competitive but has room for improvement." 
            : "Your bid needs significant improvement."}
        </p>
      </div>
    </div>
  );
};

export default OverallScoreDisplay;
