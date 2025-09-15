
import React from 'react';
import { LayoutGrid, AlignLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface ViewToggleButtonsProps {
  view: 'structured' | 'text';
  setView: (mode: 'structured' | 'text') => void;
}

export const ViewToggleButtons: React.FC<ViewToggleButtonsProps> = ({ view, setView }) => {
  return (
    <div className="flex justify-end mb-4">
      <div className="border border-gray-200 rounded-md overflow-hidden inline-flex">
        <Button
          variant="ghost"
          size="sm"
          className={`rounded-r-none ${view === 'structured' ? 'bg-blue-50 text-[#004aad]' : ''}`}
          onClick={() => setView('structured')}
        >
          <LayoutGrid className="h-4 w-4 mr-1" />
          <span className="text-xs">Structured</span>
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className={`rounded-l-none ${view === 'text' ? 'bg-blue-50 text-[#004aad]' : ''}`}
          onClick={() => setView('text')}
        >
          <AlignLeft className="h-4 w-4 mr-1" />
          <span className="text-xs">Text</span>
        </Button>
      </div>
    </div>
  );
};
