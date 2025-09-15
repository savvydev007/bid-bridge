
import React from 'react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Trophy, XCircle, Clock, Ban, HelpCircle } from 'lucide-react';

interface OutcomeSelectorProps {
  outcome: 'win' | 'loss' | 'in-review' | 'cancelled' | 'no-response';
  handleOutcomeChange: (value: string) => void;
}

export const OutcomeSelector: React.FC<OutcomeSelectorProps> = ({
  outcome,
  handleOutcomeChange,
}) => {
  return (
    <div>
      <Label className="font-medium">Outcome*</Label>
      <RadioGroup 
        value={outcome} 
        onValueChange={handleOutcomeChange}
        className="flex flex-wrap gap-4 mt-2"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="win" id="win" />
          <Label htmlFor="win" className="flex items-center cursor-pointer">
            <Trophy className="w-4 h-4 mr-1 text-green-600" />
            Win
          </Label>
        </div>
        
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="loss" id="loss" />
          <Label htmlFor="loss" className="flex items-center cursor-pointer">
            <XCircle className="w-4 h-4 mr-1 text-red-600" />
            Loss
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <RadioGroupItem value="in-review" id="in-review" />
          <Label htmlFor="in-review" className="flex items-center cursor-pointer">
            <Clock className="w-4 h-4 mr-1 text-blue-600" />
            In Review
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <RadioGroupItem value="cancelled" id="cancelled" />
          <Label htmlFor="cancelled" className="flex items-center cursor-pointer">
            <Ban className="w-4 h-4 mr-1 text-orange-600" />
            Cancelled
          </Label>
        </div>

        <div className="flex items-center space-x-2">
          <RadioGroupItem value="no-response" id="no-response" />
          <Label htmlFor="no-response" className="flex items-center cursor-pointer">
            <HelpCircle className="w-4 h-4 mr-1 text-gray-600" />
            Never Responded
          </Label>
        </div>
      </RadioGroup>
    </div>
  );
};
