
import React from 'react';
import OrganizationFilters from './filters/OrganizationFilters';
import FinancialFilters from './filters/FinancialFilters';
import SortingOptions from './filters/SortingOptions';
import DateRangeFilters from './filters/DateRangeFilters';
import { UseFormRegister, UseFormSetValue, UseFormWatch } from 'react-hook-form';
import { SearchFormValues } from './useSearchForm';

interface AdvancedFiltersProps {
  agency: string;
  placeOfPerformance: string;
  naicsCode: string;
  minAmount: string;
  maxAmount: string;
  recipientType: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  startDate: Date | undefined;
  endDate: Date | undefined;
  onRecipientTypeChange: (value: string) => void;
  onSortByChange: (value: string) => void;
  toggleSortOrder: () => void;
  onStartDateChange: (date: Date | undefined) => void;
  onEndDateChange: (date: Date | undefined) => void;
  register: UseFormRegister<SearchFormValues>;
  setValue: UseFormSetValue<SearchFormValues>;
  watch: UseFormWatch<SearchFormValues>;
}

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
  agency,
  placeOfPerformance,
  naicsCode,
  minAmount,
  maxAmount,
  recipientType,
  sortBy,
  sortOrder,
  startDate,
  endDate,
  onRecipientTypeChange,
  onSortByChange,
  toggleSortOrder,
  onStartDateChange,
  onEndDateChange,
  register,
  setValue,
  watch
}) => {
  return (
    <div className="border rounded-md p-5 space-y-2 bg-gray-50">
      <OrganizationFilters 
        agency={agency}
        placeOfPerformance={placeOfPerformance}
        recipientType={recipientType}
        onRecipientTypeChange={onRecipientTypeChange}
        register={register}
      />
      
      <FinancialFilters 
        naicsCode={naicsCode}
        minAmount={minAmount}
        maxAmount={maxAmount}
        register={register}
        setValue={setValue}
        watch={watch}
      />
      
      <SortingOptions 
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortByChange={onSortByChange}
        toggleSortOrder={toggleSortOrder}
      />
      
      <DateRangeFilters 
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={onStartDateChange}
        onEndDateChange={onEndDateChange}
      />
    </div>
  );
};

export default AdvancedFilters;
