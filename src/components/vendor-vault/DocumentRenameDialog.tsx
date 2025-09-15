
import React, { useState } from 'react';
import { Document } from '@/types/vendor-vault';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface DocumentRenameDialogProps {
  document: Document;
  onClose: () => void;
  onConfirm: (newName: string) => void;
}

const DocumentRenameDialog: React.FC<DocumentRenameDialogProps> = ({
  document,
  onClose,
  onConfirm
}) => {
  const [newName, setNewName] = useState(document.name);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(newName.trim());
  };
  
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Rename Document</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="document-name">Document Name</Label>
              <Input
                id="document-name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full"
                autoFocus
              />
            </div>
          </div>
          <DialogFooter className="mt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={!newName.trim() || newName === document.name}
              className="bg-[#007bff] hover:bg-[#0056b3]"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default DocumentRenameDialog;
