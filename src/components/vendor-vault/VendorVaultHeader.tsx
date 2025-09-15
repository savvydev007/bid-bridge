
import React from 'react';
import { Search, Filter, Calendar, Mail, Info } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DocumentSearchFilters } from '@/types/vendor-vault';
import { DOCUMENT_TYPES } from '@/constants/vendor-vault';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface VendorVaultHeaderProps {
  searchFilters: DocumentSearchFilters;
  onUpdateFilters: (filters: Partial<DocumentSearchFilters>) => void;
  onEmailDocuments: () => void;
  documentsCount: number;
}

const VendorVaultHeader: React.FC<VendorVaultHeaderProps> = ({
  searchFilters,
  onUpdateFilters,
  onEmailDocuments,
  documentsCount
}) => {
  return (
    <div className="flex flex-col space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="text-zinc-950">Tip: You can select multiple documents using the checkboxes to email, download, or delete them in bulk. Or use the &quot;Email Documents&quot; button above to choose specific documents.</p>
        </div>
        
        <div className="ml-4">
          <Button onClick={onEmailDocuments} disabled={documentsCount === 0} className="bg-[#007bff] hover:bg-[#0056b3] text-white">
            <Mail className="h-4 w-4 mr-2" />
            Email Documents
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search documents..." 
            value={searchFilters.query} 
            onChange={e => onUpdateFilters({ query: e.target.value })} 
            className="pl-9" 
          />
        </div>
        
        <div className="w-full sm:w-auto">
          <Select 
            value={searchFilters.documentType === 'all-types' ? undefined : searchFilters.documentType} 
            onValueChange={value => onUpdateFilters({ documentType: value || 'all-types' })}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All document types" />
            </SelectTrigger>
            <SelectContent>
              {DOCUMENT_TYPES.map(type => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default VendorVaultHeader;
