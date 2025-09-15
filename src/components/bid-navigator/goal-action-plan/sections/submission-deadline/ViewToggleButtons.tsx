
import React from 'react';
import { Button } from '@/components/ui/button';
import { ListFilter, FileText } from 'lucide-react';

interface ViewToggleButtonsProps {
  view: 'structured' | 'text';
  setView: (value: 'structured' | 'text') => void;
}

export const ViewToggleButtons: React.FC<ViewToggleButtonsProps> = ({ 
  view, 
  setView 
}) => {
  return (
    <div className="flex justify-end space-x-2 mb-4">
      <Button
        variant={view === 'structured' ? 'secondary' : 'outline'}
        size="sm"
        onClick={() => setView('structured')}
      >
        <ListFilter className="h-4 w-4 mr-1" />
        <span>Structured</span>
      </Button>
      
      <Button
        variant={view === 'text' ? 'secondary' : 'outline'}
        size="sm"
        onClick={() => setView('text')}
      >
        <FileText className="h-4 w-4 mr-1" />
        <span>Text</span>
      </Button>
    </div>
  );
};
