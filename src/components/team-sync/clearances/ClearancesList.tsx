
import React from 'react';
import { X, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSecurityClearances } from '@/hooks/use-security-clearances';
import { format } from 'date-fns';
import ClearanceItem from './ClearanceItem';

interface ClearancesListProps {
  teamMemberId: string;
}

const ClearancesList: React.FC<ClearancesListProps> = ({ teamMemberId }) => {
  const { 
    clearances, 
    isLoading,
    removeClearance
  } = useSecurityClearances(teamMemberId);

  const handleRemoveClearance = (clearanceId: string) => {
    if (!teamMemberId) return;
    
    removeClearance.mutate({
      teamMemberId,
      clearanceId
    });
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-medium mb-3">Clearances List</h3>
      {isLoading ? (
        <div className="flex items-center justify-center h-20">
          <LoaderCircle className="w-6 h-6 animate-spin text-[#004aad]" />
          <span className="ml-2">Loading clearances...</span>
        </div>
      ) : clearances && clearances.length > 0 ? (
        <div className="space-y-3">
          {clearances.map((clearance) => (
            <ClearanceItem 
              key={clearance.id} 
              clearance={clearance} 
              onRemove={handleRemoveClearance} 
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 italic">No security clearances added yet.</p>
      )}
    </div>
  );
};

export default ClearancesList;
