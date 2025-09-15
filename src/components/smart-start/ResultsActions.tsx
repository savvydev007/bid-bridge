
import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';

interface ResultsActionsProps {
  onPrintToPDF?: () => void;
}

const ResultsActions: React.FC<ResultsActionsProps> = ({ 
  onPrintToPDF
}) => {
  return (
    <div className="flex gap-2">
      <Button 
        variant="outline" 
        size="sm" 
        className="flex items-center gap-2"
        onClick={onPrintToPDF}
      >
        <FileText className="h-4 w-4" />
        <span className="hidden sm:inline">Print to PDF</span>
      </Button>
    </div>
  );
};

export default ResultsActions;
