
import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { TopicScore, getReadinessLevel, getTopicExplanation } from './utils/scoreAnalysis';

interface ScoreBreakdownSectionProps {
  topicScores: TopicScore[];
  overallPercentage: number;
}

const ScoreBreakdownSection: React.FC<ScoreBreakdownSectionProps> = ({ 
  topicScores,
  overallPercentage
}) => {
  const readiness = getReadinessLevel(overallPercentage);
  
  return (
    <div className="mt-6 space-y-6">
      <div className="p-4 rounded-lg bg-white shadow-sm border border-gray-100">
        <h3 className="font-semibold text-lg text-bidbridgeBlue mb-2">Your Readiness Level</h3>
        <div className="flex items-center gap-2">
          <span className={`bg-${readiness.color}-100 text-${readiness.color}-800 px-2 py-1 rounded-md text-sm font-medium`}>
            {readiness.level}
          </span>
          <span className="text-gray-600 text-sm">
            {readiness.description}
          </span>
        </div>
      </div>
      
      <div>
        <h3 className="font-semibold text-lg text-bidbridgeBlue mb-3 text-left">Topic Breakdown</h3>
        <div className="space-y-4">
          {topicScores.map((topic, index) => (
            <div key={index} className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-1">
                <h4 className="font-medium text-left">{topic.topic}</h4>
                <span className="text-sm font-bold">
                  {topic.score}/{topic.totalQuestions}
                </span>
              </div>
              <Progress value={topic.percentage} className="h-2 mb-3" />
              <div className="space-y-2 mt-2">
                {topic.answers.map((answer, i) => (
                  <div key={i} className="flex items-start gap-2">
                    {answer.answer ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                    )}
                    <p className="text-sm text-gray-700 text-left">
                      <span className="font-medium text-bidbridgeBlue">Q{answer.questionIndex + 1}:</span>{" "}
                      <span dangerouslySetInnerHTML={{ __html: answer.question }} />
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Updated "Why You Need This" to "Why This Matters" with improved styling */}
              <div className="mt-4 border-t border-gray-100 pt-3">
                <h4 className="text-sm font-semibold mt-2 text-gray-700 flex items-center">
                  <span className="bg-blue-50 text-blue-800 px-2 py-0.5 rounded-md">Why This Matters</span>
                </h4>
                <p className="text-sm text-gray-600 mt-2 text-left">
                  {getTopicExplanation(topic.topic)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScoreBreakdownSection;
