
import React from 'react';
import { Upload } from 'lucide-react';

interface CoverImagePlaceholderProps {
  className?: string;
  style?: React.CSSProperties;
}

const CoverImagePlaceholder: React.FC<CoverImagePlaceholderProps> = ({ 
  className = "", 
  style 
}) => (
  <div 
    className={`flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg ${className}`}
    style={style}
  >
    <Upload className="h-12 w-12 text-gray-400 mb-3" />
    <div className="text-center text-sm text-gray-500">
      <div className="font-medium">Optional Cover Image</div>
      <div className="text-xs">(Click to upload)</div>
    </div>
  </div>
);

export default CoverImagePlaceholder;
