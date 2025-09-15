
import React from 'react';
import { SmartMatchResult } from '@/hooks/smart-match/analysis/types';
import { Check, Info, AlertTriangle, ClipboardList, AlertCircle, Lightbulb, ArrowRight } from 'lucide-react';

interface ResultStepProps {
  resultData: SmartMatchResult;
  onStartOver: () => void;
}

const ResultStep: React.FC<ResultStepProps> = ({ resultData, onStartOver }) => {
  // Determine if it's a "Pass" or "Pursue" based on match score
  const matchStatus = resultData.matchScore >= 70 ? "Pursue" : "Pass";
  
  // Calculate color based on match status
  const getStatusColor = () => {
    return matchStatus === "Pursue" ? "text-purple-600" : "text-red-600";
  };
  
  const getMatchIcon = (score: number) => {
    if (score >= 80) return <Check className="h-6 w-6 text-green-600" />;
    if (score >= 60) return <Info className="h-6 w-6 text-amber-500" />;
    return <AlertTriangle className="h-6 w-6 text-red-500" />;
  };

  return (
    <div className="space-y-8 p-4 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-3">SMARTMatch Analysis Results</h2>
        <div className="flex justify-center items-center">
          {getMatchIcon(resultData.matchScore)}
          <span className={`text-xl font-bold ml-2 ${getStatusColor()}`}>
            {matchStatus}
          </span>
        </div>
      </div>
      
      {/* Overview */}
      <div className="mb-8">
        <h3 className={`text-xl font-bold mb-3 ${getStatusColor()}`}>
          {resultData.matchDetails.overview}
        </h3>
        <p className="text-black">{resultData.matchDetails.overview}</p>
      </div>
      
      {/* Key Requirements */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3 text-[#007bff]">Key Requirements</h3>
        <ul className="list-disc pl-6 space-y-2">
          {resultData.keyRequirements.map((item, index) => (
            <li key={index} className="text-black">{item}</li>
          ))}
        </ul>
      </div>
      
      {/* Strengths */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3 text-[#007bff] flex items-center">
          <ClipboardList className="h-5 w-5 mr-2 text-[#007bff]" />
          Strengths
        </h3>
        <ul className="list-disc pl-6 space-y-2">
          {resultData.matchDetails.strengths.map((strength, index) => (
            <li key={index} className="text-black">{strength}</li>
          ))}
        </ul>
      </div>
      
      {/* Weaknesses */}
      {resultData.matchDetails.weaknesses && resultData.matchDetails.weaknesses.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3 text-[#007bff] flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-[#007bff]" />
            Areas for Improvement
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            {resultData.matchDetails.weaknesses.map((weakness, index) => (
              <li key={index} className="text-black">{weakness}</li>
            ))}
          </ul>
        </div>
      )}
      
      {/* Recommendations */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3 text-[#007bff] flex items-center">
          <Lightbulb className="h-5 w-5 mr-2 text-[#007bff]" />
          Recommendations
        </h3>
        <ul className="list-disc pl-6 space-y-2">
          {resultData.matchDetails.recommendations.map((rec, index) => (
            <li key={index} className="text-black">{rec}</li>
          ))}
        </ul>
      </div>
      
      {/* Match Reasons */}
      {resultData.matchDetails.matchReasons && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3 text-[#007bff]">Match Details</h3>
          
          {resultData.matchDetails.matchReasons.keywordMatches?.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-black">Keyword Matches:</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {resultData.matchDetails.matchReasons.keywordMatches.map((kw, idx) => (
                  <span key={idx} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Add phrase matches if available */}
          {resultData.matchDetails.matchReasons.phraseMatches?.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-black">Service Phrase Matches:</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {resultData.matchDetails.matchReasons.phraseMatches.map((phrase, idx) => (
                  <span key={idx} className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                    {phrase}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Action Buttons section removed - previously contained Start Over button */}
    </div>
  );
};

export default ResultStep;
