
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, FileText, Building, CalendarClock } from 'lucide-react';
import { BidProject } from '@/contexts/bid-navigator/types';
import { format } from 'date-fns';

interface BidProjectToAnalyzeProps {
  project: BidProject | null;
  isLoading: boolean;
  onClear: () => void;
  onGenerate: () => Promise<void>;
  isGenerating: boolean;
}

const BidProjectToAnalyze: React.FC<BidProjectToAnalyzeProps> = ({
  project,
  isLoading,
  onClear,
  onGenerate,
  isGenerating
}) => {
  if (!project) {
    return (
      <div className="p-4 bg-blue-50/40 rounded-md border border-blue-100 text-center">
        <p className="text-gray-500 text-sm">
          Please select a project from the Bid Projects Log to generate a Goal Action Plan
        </p>
      </div>
    );
  }

  return (
    <Card className="border-blue-100 bg-white">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="font-medium text-[#004aad] flex items-center">
              <FileText className="h-4 w-4 mr-2" />
              {project.title || 'Untitled Project'}
            </h3>
            
            <div className="mt-2 space-y-1">
              <div className="flex items-center text-xs text-gray-500">
                <Building className="h-3 w-3 mr-1" />
                <span>{project.agency || 'Agency not specified'}</span>
              </div>
              
              {project.deadline && (
                <div className="flex items-center text-xs text-gray-500">
                  <CalendarClock className="h-3 w-3 mr-1" />
                  <span>Deadline: {format(new Date(project.deadline), 'MMM d, yyyy')}</span>
                </div>
              )}
              
              {project.rfp_number && (
                <div className="text-xs text-gray-500">
                  RFP #: {project.rfp_number}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onClear}
              disabled={isGenerating}
              className="text-xs"
            >
              Clear
            </Button>
            
            <Button
              onClick={onGenerate}
              disabled={isGenerating || isLoading}
              className="bg-[#007bff] hover:bg-[#0056b3] text-xs"
              size="sm"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Goal Action Plan'
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BidProjectToAnalyze;
