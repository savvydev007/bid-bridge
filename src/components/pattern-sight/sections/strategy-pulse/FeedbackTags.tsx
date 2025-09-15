
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { getBadgeColor } from './utils';

interface FeedbackTagsProps {
  tags: string[];
}

const FeedbackTags: React.FC<FeedbackTagsProps> = ({ tags }) => {
  if (tags.length === 0) {
    return (
      <div className="text-gray-500 p-4 bg-gray-50 rounded-md">
        No feedback tags available yet. Add outcomes with feedback to generate insights.
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => {
        const colors = getBadgeColor(tag);
        return (
          <Badge 
            key={index} 
            className="shadow-sm px-3 py-1"
            style={{
              backgroundColor: colors.bg,
              color: colors.text,
              borderColor: colors.border
            }}
          >
            {tag}
          </Badge>
        );
      })}
    </div>
  );
};

export default FeedbackTags;
