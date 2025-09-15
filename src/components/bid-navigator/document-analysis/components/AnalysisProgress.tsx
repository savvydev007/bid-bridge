
import React from 'react';

interface AnalysisProgressProps {
  progress: number;
}

/**
 * AnalysisProgress component
 * Displays the current progress of document analysis with descriptive status messages
 */
const AnalysisProgress: React.FC<AnalysisProgressProps> = ({ progress }) => {
  // Ensure progress is between 0 and 100
  const normalizedProgress = Math.min(Math.max(progress, 0), 100);
  
  // Determine color based on progress
  const getColor = () => {
    if (normalizedProgress < 30) return 'bg-blue-400';
    if (normalizedProgress < 70) return 'bg-blue-500';
    return 'bg-blue-600';
  };
  
  // Get more detailed status messages
  const getStatusMessage = () => {
    if (normalizedProgress < 10) return 'Initializing document analysis...';
    if (normalizedProgress < 30) return 'Preparing document structure...';
    if (normalizedProgress < 50) return 'Extracting key data points...';
    if (normalizedProgress < 70) return 'Analyzing content patterns...';
    if (normalizedProgress < 90) return 'Organizing information by category...';
    if (normalizedProgress < 100) return 'Finalizing analysis, almost there...';
    return 'Analysis complete! Displaying results...';
  };
  
  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between items-center">
        <span className="text-sm font-medium text-[#004aad]">Analyzing document</span>
        <span className="text-sm font-medium text-[#004aad]">{Math.round(normalizedProgress)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
        <div 
          className={`h-2.5 rounded-full ${getColor()} transition-all duration-300`} 
          style={{ width: `${normalizedProgress}%` }}
        ></div>
      </div>
      <div className="mt-2 text-sm text-gray-600">
        {getStatusMessage()}
      </div>
    </div>
  );
};

export default AnalysisProgress;
