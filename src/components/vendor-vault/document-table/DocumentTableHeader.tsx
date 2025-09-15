
import React from 'react';
import { TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Document } from '@/types/vendor-vault';

interface DocumentTableHeaderProps {
  sortField: keyof Document | null;
  sortOrder: 'asc' | 'desc';
  handleSort: (field: keyof Document) => void;
  onToggleAll?: () => void;
  isAllSelected?: boolean;
  isSomeSelected?: boolean;
  showCheckbox?: boolean;
}

const DocumentTableHeader: React.FC<DocumentTableHeaderProps> = ({
  sortField,
  sortOrder,
  handleSort,
  onToggleAll,
  isAllSelected,
  isSomeSelected,
  showCheckbox = false
}) => {
  const getSortIcon = (field: keyof Document) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />;
  };

  // Determine checkbox state: true if all selected, "indeterminate" if some selected, false if none
  const checkboxState = isAllSelected ? true : isSomeSelected ? "indeterminate" : false;

  return (
    <TableHeader>
      <TableRow>
        {showCheckbox && (
          <TableHead className="w-12">
            <Checkbox
              checked={checkboxState}
              onCheckedChange={onToggleAll}
              aria-label="Select all documents"
            />
          </TableHead>
        )}
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 w-[35%]"
          onClick={() => handleSort('name')}
        >
          <div className="flex items-center">
            Name
            {getSortIcon('name')}
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 w-[20%]"
          onClick={() => handleSort('type')}
        >
          <div className="flex items-center">
            Type
            {getSortIcon('type')}
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 w-[15%]"
          onClick={() => handleSort('fileSize')}
        >
          <div className="flex items-center">
            Size
            {getSortIcon('fileSize')}
          </div>
        </TableHead>
        <TableHead 
          className="cursor-pointer hover:bg-gray-50 w-[15%]"
          onClick={() => handleSort('uploadedAt')}
        >
          <div className="flex items-center">
            Uploaded
            {getSortIcon('uploadedAt')}
          </div>
        </TableHead>
        <TableHead className="w-[15%] text-right">Actions</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default DocumentTableHeader;
