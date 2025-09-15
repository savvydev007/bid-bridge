
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface ChecklistItem {
  id: string;
  text: string;
  helpText?: string;
}

interface CreateChecklistDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (checklist: {
    title: string;
    description: string;
    items: ChecklistItem[];
  }) => void;
}

const CreateChecklistDialog: React.FC<CreateChecklistDialogProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: '1', text: '', helpText: '' }
  ]);
  const { toast } = useToast();

  const addItem = () => {
    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      text: '',
      helpText: ''
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof ChecklistItem, value: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const handleSave = () => {
    if (!title.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a checklist title",
        variant: "destructive",
      });
      return;
    }

    const validItems = items.filter(item => item.text.trim());
    if (validItems.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please add at least one checklist item",
        variant: "destructive",
      });
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      items: validItems.map(item => ({
        ...item,
        text: item.text.trim(),
        helpText: item.helpText?.trim() || undefined
      }))
    });

    // Reset form
    setTitle('');
    setDescription('');
    setItems([{ id: '1', text: '', helpText: '' }]);
    onClose();

    toast({
      title: "Success",
      description: "Custom checklist created successfully",
    });
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setItems([{ id: '1', text: '', helpText: '' }]);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleCancel}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-white border border-gray-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-xl text-[#004aad]">Create Custom Checklist</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 bg-white">
          <div>
            <Label htmlFor="title">Checklist Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter checklist title..."
              className="mt-1 bg-white"
            />
          </div>
          
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter checklist description..."
              className="mt-1 bg-white"
              rows={3}
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Checklist Items *</Label>
              <Button type="button" variant="outline" size="sm" onClick={addItem}>
                <Plus className="h-4 w-4 mr-1" />
                Add Item
              </Button>
            </div>
            
            {items.map((item, index) => (
              <div key={item.id} className="border rounded-lg p-3 space-y-2 bg-gray-50">
                <div className="flex items-start gap-2">
                  <div className="flex-1">
                    <Input
                      value={item.text}
                      onChange={(e) => updateItem(item.id, 'text', e.target.value)}
                      placeholder={`Item ${index + 1}`}
                      className="bg-white"
                    />
                  </div>
                  {items.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                
                <Textarea
                  value={item.helpText || ''}
                  onChange={(e) => updateItem(item.id, 'helpText', e.target.value)}
                  placeholder="Optional help text or additional details..."
                  rows={2}
                  className="text-sm bg-white"
                />
              </div>
            ))}
          </div>
        </div>
        
        <DialogFooter className="bg-white pt-4">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-[#004aad] hover:bg-[#003a8c]">
            Create Checklist
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateChecklistDialog;
