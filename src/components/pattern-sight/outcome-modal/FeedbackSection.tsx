
import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface FeedbackSectionProps {
  agencyFeedback: string;
  selfEvaluation: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  agencyFeedback,
  selfEvaluation,
  handleInputChange,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="agencyFeedback" className="font-medium">Agency Feedback (optional)</Label>
        <Textarea
          id="agencyFeedback"
          name="agencyFeedback"
          value={agencyFeedback}
          onChange={handleInputChange}
          placeholder="Enter any feedback received from the agency"
          className="min-h-24"
        />
      </div>
      
      <div>
        <Label htmlFor="selfEvaluation" className="font-medium">Self-Evaluation (optional)</Label>
        <Textarea
          id="selfEvaluation"
          name="selfEvaluation"
          value={selfEvaluation}
          onChange={handleInputChange}
          placeholder="Enter your own thoughts on the bid performance"
          className="min-h-24"
        />
      </div>
    </div>
  );
};
