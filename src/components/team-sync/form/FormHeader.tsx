
import React from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface FormHeaderProps {
  isEditing: boolean;
  onCancel: () => void;
}

const FormHeader: React.FC<FormHeaderProps> = ({ isEditing, onCancel }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-[#004aad]">
        {isEditing ? 'Edit Team Member' : 'Add New Team Member'}
      </h2>
      <Button variant="ghost" onClick={onCancel}>
        <X className="w-4 h-4 mr-2" />
        Cancel
      </Button>
    </div>
  );
};

export default FormHeader;
