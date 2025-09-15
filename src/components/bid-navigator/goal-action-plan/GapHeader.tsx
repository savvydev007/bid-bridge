
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw } from 'lucide-react';

interface GapHeaderProps {
  isGenerated: boolean;
  handleDownload: () => void;
}

const GapHeader: React.FC<GapHeaderProps> = ({ isGenerated, handleDownload }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-gradient-to-r from-[#004aad] to-[#007bff] rounded-lg shadow-md text-white">
      <div>
        <h2 className="text-lg font-semibold">
          Your Goal Action Plan (YGAP)
        </h2>
        <p className="text-sm text-blue-100">
          Your comprehensive RFP analysis with 16 organized sections
        </p>
      </div>
      
      <div className="flex gap-3">
        <Button
          onClick={handleDownload}
          variant="outline"
          className="text-white border-white hover:bg-white hover:text-[#004aad] transition-colors"
        >
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="text-blue-100 border-blue-200 hover:bg-blue-800 hover:border-white transition-colors"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
};

export default GapHeader;
