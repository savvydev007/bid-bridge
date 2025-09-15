
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Image, Award } from 'lucide-react';

interface DocumentTypeFilterProps {
  activeFilter: 'all' | 'proposals' | 'general';
  onFilterChange: (filter: 'all' | 'proposals' | 'general') => void;
  proposalCount: number;
  generalCount: number;
  totalCount: number;
}

const DocumentTypeFilter: React.FC<DocumentTypeFilterProps> = ({
  activeFilter,
  onFilterChange,
  proposalCount,
  generalCount,
  totalCount
}) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <Button
        variant={activeFilter === 'all' ? 'default' : 'outline'}
        onClick={() => onFilterChange('all')}
        className="flex items-center gap-2"
      >
        <FileText className="h-4 w-4" />
        All Documents
        <Badge variant="secondary" className="ml-1">
          {totalCount}
        </Badge>
      </Button>
      
      <Button
        variant={activeFilter === 'proposals' ? 'default' : 'outline'}
        onClick={() => onFilterChange('proposals')}
        className="flex items-center gap-2"
      >
        <Award className="h-4 w-4" />
        Cover Page Templates
        <Badge variant="secondary" className="ml-1">
          {proposalCount}
        </Badge>
      </Button>
      
      <Button
        variant={activeFilter === 'general' ? 'default' : 'outline'}
        onClick={() => onFilterChange('general')}
        className="flex items-center gap-2"
      >
        <Image className="h-4 w-4" />
        General Documents
        <Badge variant="secondary" className="ml-1">
          {generalCount}
        </Badge>
      </Button>
    </div>
  );
};

export default DocumentTypeFilter;
