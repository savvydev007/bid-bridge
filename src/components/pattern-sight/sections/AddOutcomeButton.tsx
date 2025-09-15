
import React from 'react';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

interface AddOutcomeButtonProps {
  onClick: () => void;
}

const AddOutcomeButton: React.FC<AddOutcomeButtonProps> = ({ onClick }) => {
  return (
    <div className="flex justify-center mt-8">
      <Button 
        className="bg-[#ffd700] hover:bg-[#e6c200] text-[#004aad] font-medium px-6 py-2 rounded-lg shadow-md transition-all"
        onClick={onClick}
      >
        <PlusCircle className="mr-2 h-5 w-5" />
        Add Response, Debriefing, or Updates
      </Button>
    </div>
  );
};

export default AddOutcomeButton;
