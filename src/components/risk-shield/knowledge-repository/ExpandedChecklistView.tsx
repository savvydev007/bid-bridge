
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckSquare, X } from 'lucide-react';

interface ExpandedChecklistViewProps {
  checklist: any;
  isOpen: boolean;
  onClose: () => void;
}

const ExpandedChecklistView: React.FC<ExpandedChecklistViewProps> = ({
  checklist,
  isOpen,
  onClose
}) => {
  if (!checklist) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-[#004aad]">
              {checklist.title}
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          <p className="text-gray-600">{checklist.description}</p>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#004aad]">Checklist Items</h3>
            <div className="space-y-3">
              {checklist.items.map((item: string, index: number) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <CheckSquare className="h-5 w-5 text-[#004aad] mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExpandedChecklistView;
