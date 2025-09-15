
import React from 'react';
import { Goal } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FormSectionProps } from './types';

const GoalsSection: React.FC<FormSectionProps> = ({ formData, handleChange }) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="goals">Task Goals</Label>
      <div className="flex items-center mb-2 text-sm text-gray-600">
        <Goal className="h-4 w-4 mr-1 text-gray-500" />
        <span>Define what needs to be accomplished</span>
      </div>
      <Textarea
        id="goals"
        value={formData.goals}
        onChange={(e) => handleChange('goals', e.target.value)}
        placeholder="Enter task goals or objectives"
        rows={2}
        className="resize-none focus:border-[#007bff] focus:ring-[#007bff]/10"
      />
    </div>
  );
};

export default GoalsSection;
