
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Save, Check } from 'lucide-react';
import { toast } from 'sonner';

interface SaveProgressButtonProps {
  onSave: () => Promise<void> | void;
  disabled?: boolean;
  className?: string;
}

const SaveProgressButton: React.FC<SaveProgressButtonProps> = ({
  onSave,
  disabled = false,
  className = ""
}) => {
  const [isSaving, setIsSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const handleSave = async () => {
    if (isSaving || disabled) return;

    try {
      setIsSaving(true);
      await onSave();
      
      setJustSaved(true);
      toast.success('Progress saved successfully!');
      
      // Reset the success state after 2 seconds
      setTimeout(() => setJustSaved(false), 2000);
    } catch (error) {
      console.error('Error saving progress:', error);
      toast.error('Failed to save progress. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Button
      onClick={handleSave}
      disabled={isSaving || disabled}
      variant="outline"
      className={`border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white ${className}`}
    >
      {isSaving ? (
        <>
          <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
          Saving...
        </>
      ) : justSaved ? (
        <>
          <Check className="h-4 w-4 mr-2 text-green-600" />
          Saved!
        </>
      ) : (
        <>
          <Save className="h-4 w-4 mr-2" />
          Save Progress
        </>
      )}
    </Button>
  );
};

export default SaveProgressButton;
