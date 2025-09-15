
import React from 'react';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SortDesc, ArrowUpDown } from 'lucide-react';
import { sortOptions } from '../../../types';

interface SortingOptionsProps {
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSortByChange: (value: string) => void;
  toggleSortOrder: () => void;
}

const SortingOptions: React.FC<SortingOptionsProps> = ({
  sortBy,
  sortOrder,
  onSortByChange,
  toggleSortOrder
}) => {
  return (
    <div className="mt-4">
      <Label className="flex items-center gap-1 mb-3">
        <SortDesc size={16} className="text-gray-500" />
        Sort Results
      </Label>
      <div className="flex gap-2">
        <div className="flex-1">
          <Select value={sortBy} onValueChange={onSortByChange}>
            <SelectTrigger id="sort_by">
              <SelectValue placeholder="Sort by..." />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map(option => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          variant="outline"
          size="default"
          onClick={toggleSortOrder}
          className="px-3"
          title={`Sort ${sortOrder === 'asc' ? 'Ascending' : 'Descending'}`}
        >
          <ArrowUpDown className="h-4 w-4" />
          <span className="ml-1 text-xs">
            {sortOrder === 'asc' ? 'Low→High' : 'High→Low'}
          </span>
        </Button>
      </div>
    </div>
  );
};

export default SortingOptions;
