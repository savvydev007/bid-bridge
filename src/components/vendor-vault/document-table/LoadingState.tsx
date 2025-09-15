
import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="h-8 w-8 animate-spin text-[#007bff] mb-4" />
      <p className="text-gray-500">Loading documents...</p>
    </div>
  );
};

export default LoadingState;
