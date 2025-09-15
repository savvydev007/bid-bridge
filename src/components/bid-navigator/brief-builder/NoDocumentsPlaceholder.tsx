
import React from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';

interface NoDocumentsPlaceholderProps {
  onCreateFirst: () => void;
}

const NoDocumentsPlaceholder: React.FC<NoDocumentsPlaceholderProps> = ({
  onCreateFirst
}) => {
  return (
    <div className="text-center py-8 animate-fadeIn">
      <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-3 animate-float" />
      <h3 className="text-lg font-medium mb-1">No Documents Yet</h3>
      <p className="text-sm text-gray-500 mb-4">
        Generate your first document using the Create Documents tab
      </p>
      <Button 
        variant="outline" 
        onClick={onCreateFirst}
        className="bg-[#ffd700] text-[#004aad] hover:bg-[#ffe44d] border-none transition-all duration-300 hover:scale-105"
      >
        Create Your First Document
      </Button>
    </div>
  );
};

export default NoDocumentsPlaceholder;
