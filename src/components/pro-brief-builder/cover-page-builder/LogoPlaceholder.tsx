
import React from 'react';
import { ImageIcon } from 'lucide-react';

interface LogoPlaceholderProps {
  className?: string;
}

const LogoPlaceholder: React.FC<LogoPlaceholderProps> = ({ className = "" }) => (
  <div className={`flex flex-col items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg ${className}`}>
    <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
    <div className="text-center text-xs text-gray-500">
      <div className="font-medium">Your Logo Here</div>
      <div>(Max size: 600x600px)</div>
    </div>
  </div>
);

export default LogoPlaceholder;
