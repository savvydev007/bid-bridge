
import { useState } from 'react';

/**
 * Hook to manage form state values not directly tied to form inputs
 */
export const useFormState = () => {
  // Use minimum valid date for USASpending API
  const MIN_VALID_DATE = new Date('2007-10-01');
  
  const [showFilters, setShowFilters] = useState(false);
  const [awardType, setAwardType] = useState<string>("all");
  const [recipientType, setRecipientType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("Award Amount");
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [startDate, setStartDate] = useState<Date | undefined>(MIN_VALID_DATE);
  const [endDate, setEndDate] = useState<Date | undefined>(new Date());
  
  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return {
    showFilters,
    setShowFilters,
    awardType,
    setAwardType,
    recipientType,
    setRecipientType,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    toggleFilters,
    toggleSortOrder
  };
};
