
import React from 'react';
import { LayoutGrid, AlignLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ViewToggleButtonsProps {
  view: 'structured' | 'text';
  setView: (mode: 'structured' | 'text') => void;
}

export const ViewToggleButtons: React.FC<ViewToggleButtonsProps> = ({ view, setView }) => {
  return (
    <div className="flex gap-2 justify-end mb-4">
      <Button
        variant="outline"
        size="sm"
        className={`flex items-center gap-1 ${
          view === 'structured' ? 'bg-blue-50 border-blue-200' : ''
        }`}
        onClick={() => setView('structured')}
      >
        <LayoutGrid size={16} />
        <span className="text-xs">Structured</span>
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        className={`flex items-center gap-1 ${
          view === 'text' ? 'bg-blue-50 border-blue-200' : ''
        }`}
        onClick={() => setView('text')}
      >
        <AlignLeft size={16} />
        <span className="text-xs">Text</span>
      </Button>
    </div>
  );
};
