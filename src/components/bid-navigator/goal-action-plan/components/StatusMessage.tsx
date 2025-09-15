
import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface StatusMessageProps {
  type: 'error' | 'success';
  title: string;
  description: string;
}

export const StatusMessage: React.FC<StatusMessageProps> = ({ type, title, description }) => {
  const bgColor = type === 'error' ? 'yellow' : 'green';
  const Icon = type === 'error' ? AlertCircle : CheckCircle;

  return (
    <div className={`rounded-md bg-${bgColor}-50 p-3 border border-${bgColor}-200 mt-4`}>
      <div className="flex items-start">
        <Icon className={`h-5 w-5 text-${bgColor}-500 mr-2 mt-0.5`} />
        <div>
          <p className={`text-sm font-medium text-${bgColor}-800`}>
            {title}
          </p>
          <p className={`text-xs text-${bgColor}-700 mt-1`}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
