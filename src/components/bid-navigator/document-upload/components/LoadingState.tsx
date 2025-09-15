
import React from 'react';
import { Spinner } from '@/components/ui/spinner';

export const LoadingState = () => {
  return (
    <div className="flex items-center justify-center py-10">
      <Spinner className="mr-2" /> 
      <span>Loading project data...</span>
    </div>
  );
};
