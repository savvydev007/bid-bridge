
import { useState, useMemo } from 'react';
import { AwardResult } from '../../types';

export const useResultsSorting = (results: AwardResult[]) => {
  const [sortField, setSortField] = useState<string>('amount');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sortedResults = useMemo(() => {
    if (!results || results.length === 0) return results;

    const sorted = [...results].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortField) {
        case 'amount':
          aValue = a["Award Amount"] || 0;
          bValue = b["Award Amount"] || 0;
          break;
        case 'agency':
          aValue = a["Awarding Agency"] || '';
          bValue = b["Awarding Agency"] || '';
          break;
        case 'recipient':
          aValue = a["Recipient Name"] || '';
          bValue = b["Recipient Name"] || '';
          break;
        case 'startDate':
          aValue = new Date(a["Start Date"] || 0).getTime();
          bValue = new Date(b["Start Date"] || 0).getTime();
          break;
        default:
          return 0;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [results, sortField, sortOrder]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder(field === 'amount' ? 'desc' : 'asc'); // Default to desc for amount, asc for others
    }
  };

  return {
    sortedResults,
    sortField,
    sortOrder,
    handleSort,
  };
};
