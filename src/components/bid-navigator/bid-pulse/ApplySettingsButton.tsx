
import React from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ApplySettingsButtonProps {
  isApplied: boolean;
  handleApplySettings: () => void;
}

const ApplySettingsButton: React.FC<ApplySettingsButtonProps> = ({ isApplied, handleApplySettings }) => {
  return (
    <div className="border-t border-gray-200 pt-4">
      <Button 
        onClick={handleApplySettings}
        className="w-full bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center justify-center gap-2"
      >
        {isApplied ? (
          <><Check className="h-4 w-4" /> Settings Applied</>
        ) : (
          <>Apply BIDPulse Settings</>
        )}
      </Button>
      
      {isApplied && (
        <p className="text-center text-sm text-gray-500 mt-2">
          These settings will be applied to all responses in this BID project
        </p>
      )}
    </div>
  );
};

export default ApplySettingsButton;
