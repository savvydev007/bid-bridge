
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface TaskPaginationSettingsProps {
  itemsPerPage: number;
  onItemsPerPageChange: (value: number) => void;
  totalItems: number;
  currentPage: number;
}

const TaskPaginationSettings: React.FC<TaskPaginationSettingsProps> = ({
  itemsPerPage,
  onItemsPerPageChange,
  totalItems,
  currentPage
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex items-center justify-between p-4 border-t border-gray-100">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label htmlFor="items-per-page" className="text-sm">Items per page:</Label>
          <Select value={itemsPerPage.toString()} onValueChange={(value) => onItemsPerPageChange(Number(value))}>
            <SelectTrigger id="items-per-page" className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="15">15</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="text-sm text-gray-600">
          Showing {startItem}-{endItem} of {totalItems} tasks
        </div>
      </div>
    </div>
  );
};

export default TaskPaginationSettings;
