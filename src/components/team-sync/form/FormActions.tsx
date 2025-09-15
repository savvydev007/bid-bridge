
import React from 'react';
import { Button } from '@/components/ui/button';
import { LoaderCircle, Save, X } from 'lucide-react';

interface FormActionsProps {
  isSubmitting: boolean;
  onCancel: () => void;
  isEditing: boolean;
}

const FormActions: React.FC<FormActionsProps> = ({ 
  isSubmitting, 
  onCancel,
  isEditing
}) => {
  return (
    <div className="flex justify-end space-x-4">
      <Button 
        type="button" 
        variant="outline" 
        onClick={onCancel}
        disabled={isSubmitting}
        className="border-[#004aad] text-[#004aad] hover:bg-[#004aad]/10"
      >
        <X className="w-4 h-4 mr-2" />
        Cancel
      </Button>
      <Button 
        type="submit" 
        disabled={isSubmitting}
        className="bg-[#004aad] hover:bg-[#004aad]/90 text-white"
      >
        {isSubmitting && <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />}
        <Save className="w-4 h-4 mr-2" />
        {isEditing ? 'Update' : 'Save'}
      </Button>
    </div>
  );
};

export default FormActions;
