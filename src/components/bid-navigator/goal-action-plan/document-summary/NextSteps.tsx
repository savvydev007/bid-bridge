
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface NextStepsProps {
  nextSteps: string[];
}

const NextSteps: React.FC<NextStepsProps> = ({ nextSteps }) => {
  if (!nextSteps || nextSteps.length === 0) {
    return (
      <div>
        <h2 className="text-xl font-bold text-[#004aad] mb-3">Next Steps</h2>
        <p className="text-gray-500 italic">No next steps are available for this document.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-[#004aad] mb-3">Next Steps</h2>
      <ol className="space-y-2 list-decimal list-inside">
        {nextSteps.map((step, index) => (
          <li key={index} className="flex items-start ml-5">
            <ArrowRight className="h-5 w-5 text-[#007bff] mr-2 shrink-0 mt-0.5" />
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default NextSteps;
