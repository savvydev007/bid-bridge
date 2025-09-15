
import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface HoverableDescriptionProps {
  description: string;
}

const HoverableDescription: React.FC<HoverableDescriptionProps> = ({ description }) => {
  // Extract first two sentences
  const sentences = description.split(/(?<=[.!?])\s+/);
  const firstTwoSentences = sentences.slice(0, 2).join(' ');
  
  // Only show hover functionality if there are more than 2 sentences
  if (sentences.length <= 2) {
    return (
      <p className="text-gray-600 mt-2 text-base">
        {description}
      </p>
    );
  }

  return (
    <div className="text-gray-600 mt-2 text-base">
      <Popover>
        <PopoverTrigger asChild>
          <span className="cursor-help hover:text-[#004aad] transition-colors duration-200">
            {firstTwoSentences}
            <span className="text-[#007bff] ml-1 text-sm font-medium">
              (hover for more details...)
            </span>
          </span>
        </PopoverTrigger>
        <PopoverContent className="w-96 p-4 bg-white border border-gray-200 shadow-lg">
          <div className="text-sm text-gray-700 leading-relaxed">
            {description}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default HoverableDescription;
