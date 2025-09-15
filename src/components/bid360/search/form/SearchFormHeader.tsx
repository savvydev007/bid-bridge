
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel, SelectSeparator } from '@/components/ui/select';
import { Search, Award } from 'lucide-react';
import { awardTypeOptions, AwardTypeOption } from '../../types';
import { UseFormRegister } from 'react-hook-form';
import { SearchFormValues } from './useSearchForm';

interface SearchFormHeaderProps {
  keyword: string;
  awardType: string;
  onKeywordChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAwardTypeChange: (value: string) => void;
  errors: any;
  register: UseFormRegister<SearchFormValues>;
}

const SearchFormHeader: React.FC<SearchFormHeaderProps> = ({
  keyword,
  awardType,
  onAwardTypeChange,
  errors,
  register
}) => {
  // Group award type options by category
  const groupedOptions = awardTypeOptions.reduce((acc: AwardTypeOption[], option) => {
    if (option.group === true) {
      // This is a group header
      acc.push({ ...option, isGroupHeader: true });
    } else if (option.value === 'all') {
      // Special case for "All Award Types"
      acc.push(option);
    } else if (option.group) {
      // This belongs to a group
      acc.push(option);
    }
    return acc;
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1">
        <Label htmlFor="keyword" className="flex items-center gap-1 mb-3">
          <Search size={16} className="text-gray-500" />
          Keyword(s)
        </Label>
        <Input 
          id="keyword" 
          placeholder="Search by keywords" 
          {...register('keyword')}
          className="w-full" 
        />
        {errors.keyword && <p className="text-red-500 text-xs mt-1">{errors.keyword.message}</p>}
      </div>
      
      <div className="w-full md:w-1/3">
        <Label htmlFor="award_type" className="flex items-center gap-1 mb-3">
          <Award size={16} className="text-gray-500" />
          Award Type
        </Label>
        <Select value={awardType} onValueChange={onAwardTypeChange}>
          <SelectTrigger id="award_type" className="w-full">
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Award Types</SelectItem>
            <SelectSeparator />
            
            {/* Contracts group */}
            <SelectGroup>
              <SelectLabel>Contracts</SelectLabel>
              {awardTypeOptions
                .filter(option => option.group === "contracts" && !option.isGroupHeader)
                .map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))
              }
            </SelectGroup>
            
            {/* Grants group */}
            <SelectGroup>
              <SelectLabel>Grants</SelectLabel>
              {awardTypeOptions
                .filter(option => option.group === "grants" && !option.isGroupHeader)
                .map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))
              }
            </SelectGroup>
            
            {/* Direct Payments group */}
            <SelectGroup>
              <SelectLabel>Direct Payments</SelectLabel>
              {awardTypeOptions
                .filter(option => option.group === "direct_payments" || option.group === "other_financial_assistance")
                .map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))
              }
            </SelectGroup>
            
            {/* Loans group */}
            <SelectGroup>
              <SelectLabel>Loans</SelectLabel>
              {awardTypeOptions
                .filter(option => option.group === "loans")
                .map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))
              }
            </SelectGroup>
            
            {/* IDVs group */}
            <SelectGroup>
              <SelectLabel>Indefinite Delivery Vehicles</SelectLabel>
              {awardTypeOptions
                .filter(option => option.group === "idvs")
                .map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))
              }
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default SearchFormHeader;
