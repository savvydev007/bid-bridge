import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building, MapPin, Users } from 'lucide-react';
import { recipientTypeOptions } from '../../../types';
import { UseFormRegister } from 'react-hook-form';
import { SearchFormValues } from '../useSearchForm';
interface OrganizationFiltersProps {
  agency: string;
  placeOfPerformance: string;
  recipientType: string;
  onRecipientTypeChange: (value: string) => void;
  register: UseFormRegister<SearchFormValues>;
}
const OrganizationFilters: React.FC<OrganizationFiltersProps> = ({
  agency,
  placeOfPerformance,
  recipientType,
  onRecipientTypeChange,
  register
}) => {
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <Label htmlFor="agency" className="flex items-center gap-1 mb-3">
          <Building size={16} className="text-gray-500" />
          Agency Name
        </Label>
        <Input id="agency" placeholder="E.g. DoD, NASA, HHS, etc." {...register('agency')} />
        
      </div>
      
      <div>
        <Label htmlFor="place_of_performance" className="flex items-center gap-1 mb-3">
          <MapPin size={16} className="text-gray-500" />
          Place of Performance
        </Label>
        <Input id="place_of_performance" placeholder="Enter state as CA, TX, etc" {...register('place_of_performance')} />
      </div>
      
      <div>
        <Label htmlFor="recipient_type" className="flex items-center gap-1 mb-3">
          <Users size={16} className="text-gray-500" />
          Recipient Type
        </Label>
        <Select value={recipientType} onValueChange={onRecipientTypeChange}>
          <SelectTrigger id="recipient_type">
            <SelectValue placeholder="Any recipient type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any recipient type</SelectItem>
            {recipientTypeOptions.map(option => <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>)}
          </SelectContent>
        </Select>
      </div>
    </div>;
};
export default OrganizationFilters;