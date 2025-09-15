
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface ProgressSectionProps {
  progress: number;
  setProgress: (value: number) => void;
}

const ProgressSection: React.FC<ProgressSectionProps> = ({
  progress,
  setProgress
}) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="progress">Progress ({progress}%)</Label>
      <div className="flex items-center space-x-2">
        <Input
          id="progress"
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => setProgress(parseInt(e.target.value))}
          className="w-full"
        />
        <span className="w-12 text-center text-sm">{progress}%</span>
      </div>
    </div>
  );
};

export default ProgressSection;
