
import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

interface Clearance {
  id: string;
  clearance_level: string;
  issue_date?: string | null;
  expiration_date?: string | null;
}

interface ClearanceItemProps {
  clearance: Clearance;
  onRemove: (id: string) => void;
}

const ClearanceItem: React.FC<ClearanceItemProps> = ({ clearance, onRemove }) => {
  return (
    <div className="p-3 border rounded-md flex justify-between items-center bg-gray-50">
      <div>
        <div className="font-medium text-[#004aad]">{clearance.clearance_level}</div>
        <div className="text-sm text-gray-600">
          {clearance.issue_date && (
            <span>Issued: {format(new Date(clearance.issue_date), 'MMM d, yyyy')}</span>
          )}
          {clearance.issue_date && clearance.expiration_date && (
            <span> • </span>
          )}
          {clearance.expiration_date && (
            <span>Expires: {format(new Date(clearance.expiration_date), 'MMM d, yyyy')}</span>
          )}
        </div>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-gray-500 hover:text-red-500 hover:bg-transparent"
        onClick={() => onRemove(clearance.id)}
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Remove</span>
      </Button>
    </div>
  );
};

export default ClearanceItem;
