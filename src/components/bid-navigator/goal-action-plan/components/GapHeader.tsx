
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw, Lock, Unlock, FileText } from 'lucide-react';

interface GapHeaderProps {
  isGenerated: boolean;
  isGenerating?: boolean;
  isAdmin?: boolean;
  isLocked?: boolean;
  onRefresh?: () => void;
  onDownload: () => void;
  onToggleLock?: () => void;
  onPrintToPDF?: () => void;
}

const GapHeader: React.FC<GapHeaderProps> = ({
  isGenerated,
  isGenerating = false,
  isAdmin = false,
  isLocked = false,
  onRefresh,
  onDownload,
  onToggleLock,
  onPrintToPDF
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-gradient-to-r from-[#004aad] to-[#007bff] rounded-lg shadow-md text-white">
      <div>
        <h2 className="text-lg font-semibold">
          Your Goal Action Plan (YGAP)
        </h2>
        <p className="text-sm text-white">The Goal Action Plan breaks down complex RFPs and SBIR grants into clear, actionable steps. </p>
      </div>
      
      <div className="flex gap-3">
        {onPrintToPDF && (
          <Button 
            onClick={onPrintToPDF} 
            variant="outline" 
            className="text-blue-100 border-blue-200 hover:bg-blue-800 hover:border-white transition-colors"
          >
            <FileText className="h-4 w-4 mr-2" />
            Print to PDF
          </Button>
        )}
        
        {onRefresh && (
          <Button 
            onClick={onRefresh} 
            variant="outline" 
            className="text-blue-100 border-blue-200 hover:bg-blue-800 hover:border-white transition-colors" 
            disabled={isGenerating}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Analyzing...' : 'Refresh'}
          </Button>
        )}
        
        {isAdmin && onToggleLock && (
          <Button 
            onClick={onToggleLock} 
            variant="outline" 
            className="text-blue-100 border-blue-200 hover:bg-blue-800 hover:border-white transition-colors"
          >
            {isLocked ? (
              <>
                <Lock className="h-4 w-4 mr-2" />
                Unlock
              </>
            ) : (
              <>
                <Unlock className="h-4 w-4 mr-2" />
                Lock
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default GapHeader;
