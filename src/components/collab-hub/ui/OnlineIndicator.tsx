
import React from 'react';
import { cn } from '@/lib/utils';

interface OnlineIndicatorProps {
  isOnline: boolean;
  className?: string;
}

const OnlineIndicator: React.FC<OnlineIndicatorProps> = ({ isOnline, className }) => {
  return (
    <div
      className={cn(
        'h-3 w-3 rounded-full border-2 border-white',
        isOnline ? 'bg-green-500' : 'bg-gray-400',
        className
      )}
    />
  );
};

export default OnlineIndicator;
