
import React from 'react';
import { SearchFormValues, useSearchForm } from './form/useSearchForm';
import { AwardSearchParams } from '../types';
import SearchFormHeader from './form/SearchFormHeader';
import FilterToggle from './form/FilterToggle';
import AdvancedFilters from './form/AdvancedFilters';
import SearchButton from './form/SearchButton';
import SearchTips from './SearchTips';

interface SearchFormProps {
  onSubmit: (params: AwardSearchParams) => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({
  onSubmit,
  isLoading
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    formValues,
    awardType,
    setAwardType,
    recipientType,
    setRecipientType,
    sortBy,
    setSortBy,
    sortOrder,
    showFilters,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    toggleFilters,
    toggleSortOrder,
    handleSearchSubmit
  } = useSearchForm(onSubmit);
  
  return (
    <form onSubmit={handleSubmit(handleSearchSubmit)} className="space-y-4">
      <SearchFormHeader 
        keyword={formValues.keyword || ''}
        awardType={awardType}
        onKeywordChange={(e) => {}}
        onAwardTypeChange={setAwardType}
        errors={errors}
        register={register}
      />
      
      <FilterToggle 
        showFilters={showFilters} 
        toggleFilters={toggleFilters} 
      />
      
      {showFilters && (
        <AdvancedFilters 
          agency={formValues.agency || ''}
          placeOfPerformance={formValues.place_of_performance || ''}
          naicsCode={formValues.naics_code || ''}
          minAmount={formValues.min_amount || ''}
          maxAmount={formValues.max_amount || ''}
          recipientType={recipientType}
          sortBy={sortBy}
          sortOrder={sortOrder}
          startDate={startDate}
          endDate={endDate}
          onRecipientTypeChange={setRecipientType}
          onSortByChange={setSortBy}
          toggleSortOrder={toggleSortOrder}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          register={register}
          setValue={setValue}
          watch={watch}
        />
      )}
      
      <SearchButton isLoading={isLoading} />
      
      <SearchTips />
    </form>
  );
};

export default SearchForm;
