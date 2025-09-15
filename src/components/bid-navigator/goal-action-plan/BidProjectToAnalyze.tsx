
import React from 'react';
import { BidProject } from '@/contexts/bid-navigator/types';
import { FileText, Calendar, Building, FileBarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BidProjectToAnalyzeProps {
  project: BidProject | null;
  isLoading: boolean;
  onClear: () => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const BidProjectToAnalyze: React.FC<BidProjectToAnalyzeProps> = ({
  project,
  isLoading,
  onClear,
  onGenerate,
  isGenerating
}) => {
  if (isLoading) {
    return (
      <div className="p-4 border border-blue-100 rounded-lg bg-blue-50 animate-pulse">
        <div className="h-5 bg-blue-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-blue-200 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-blue-200 rounded w-2/3"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
        <div className="flex items-center text-gray-500">
          <FileBarChart className="h-5 w-5 mr-2" />
          <p className="text-sm">Select a project from the Bid Projects Log to analyze</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 border border-[#007bff]/20 rounded-lg bg-[#f0f7ff]">
      <div className="flex flex-col space-y-2">
        <div className="flex items-start">
          <FileText className="h-5 w-5 text-[#007bff] mr-2 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-medium text-[#004aad]">Bid Project to be Analyzed</h3>
            <p className="text-sm font-medium">{project.title}</p>
          </div>
        </div>
        
        <div className="flex items-center text-sm text-gray-600 ml-7">
          <Building className="h-4 w-4 mr-1 text-gray-500" />
          <span>{project.agency || 'Agency not specified'}</span>
        </div>
        
        {project.rfp_number && (
          <div className="flex items-center text-sm text-gray-600 ml-7">
            <span className="font-medium mr-1">RFP#:</span>
            <span>{project.rfp_number}</span>
          </div>
        )}
        
        {project.deadline && (
          <div className="flex items-center text-sm text-gray-600 ml-7">
            <Calendar className="h-4 w-4 mr-1 text-gray-500" />
            <span>{new Date(project.deadline).toLocaleDateString()}</span>
          </div>
        )}
        
        <div className="flex justify-between items-center mt-2 pt-2 border-t border-blue-100">
          <Button
            variant="outline"
            size="sm"
            onClick={onClear}
            className="text-gray-600 text-xs border-gray-300 hover:bg-gray-100"
            disabled={isGenerating}
          >
            Clear
          </Button>
          
          <Button
            onClick={onGenerate}
            size="sm"
            className="bg-[#004aad] hover:bg-[#003a8d] text-white text-xs"
            disabled={isGenerating}
          >
            {isGenerating ? 'Generating...' : 'Generate Goal Action Plan'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BidProjectToAnalyze;
