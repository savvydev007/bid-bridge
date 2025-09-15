
import React, { useState } from 'react';
import { Plus, LoaderCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { DatePicker } from '@/components/ui/date-picker';
import { useSecurityClearances } from '@/hooks/use-security-clearances';

interface ClearanceFormProps {
  teamMemberId: string;
}

// Clearance levels with better options
const CLEARANCE_LEVELS = [
  'None',
  'Public Trust',
  'Confidential',
  'Secret',
  'Top Secret',
  'TS/SCI'
];

const ClearanceForm: React.FC<ClearanceFormProps> = ({ teamMemberId }) => {
  const [clearanceLevel, setClearanceLevel] = useState<string>('');
  const [issueDate, setIssueDate] = useState<Date | undefined>(undefined);
  const [expirationDate, setExpirationDate] = useState<Date | undefined>(undefined);
  
  const { addClearance } = useSecurityClearances(teamMemberId);

  const handleAddClearance = () => {
    if (!clearanceLevel || !teamMemberId) return;
    
    addClearance.mutate({
      teamMemberId,
      clearanceLevel,
      issueDate,
      expirationDate
    });
    
    // Reset form
    setClearanceLevel('');
    setIssueDate(undefined);
    setExpirationDate(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="flex items-center text-sm font-medium mb-1" htmlFor="clearance-level">
            <Shield className="w-4 h-4 mr-1 text-[#004aad]" />
            Clearance Level
          </label>
          <Select
            value={clearanceLevel}
            onValueChange={setClearanceLevel}
          >
            <SelectTrigger id="clearance-level" className="bg-white">
              <SelectValue placeholder="Select clearance level" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {CLEARANCE_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">
            Issue Date
          </label>
          <DatePicker
            selected={issueDate}
            onSelect={setIssueDate}
            placeholder="Select issue date"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">
            Expiration Date
          </label>
          <DatePicker
            selected={expirationDate}
            onSelect={setExpirationDate}
            placeholder="Select expiration date"
          />
        </div>
      </div>

      <Button 
        type="button" 
        onClick={handleAddClearance}
        disabled={!clearanceLevel || addClearance.isPending}
        className="bg-[#007bff] hover:bg-[#0056b3] text-white"
      >
        {addClearance.isPending && <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />}
        <Plus className="w-4 h-4 mr-2" />
        Add Clearance
      </Button>
    </div>
  );
};

export default ClearanceForm;
