
import React from 'react';
import { Button } from '@/components/ui/button';

interface SuggestedQuestionsProps {
  onQuestionSelect: (question: string) => void;
}

const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({ onQuestionSelect }) => {
  const suggestedQuestions = [
    "What should we do first after winning the bid?",
    "How do I find qualified subcontractors?",
    "Help me with pricing strategy",
    "What compliance requirements do I need?"
  ];

  return (
    <div className="px-4 py-3 bg-gray-50">
      <p className="text-xs text-gray-600 mb-2">Try asking:</p>
      <div className="flex flex-wrap gap-2">
        {suggestedQuestions.map((question, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            className="text-xs h-7 px-2 hover:bg-[#004aad]/5"
            onClick={() => onQuestionSelect(question)}
          >
            {question}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedQuestions;
