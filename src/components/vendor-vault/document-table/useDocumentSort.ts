
import { useState, useMemo } from 'react';
import { Document } from '@/types/vendor-vault';

export const useDocumentSort = (documents: Document[]) => {
  const [sortField, setSortField] = useState<keyof Document | null>('uploadedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const handleSort = (field: keyof Document) => {
    // If clicking the same field, toggle order
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // New field, set it and default to ascending for name, descending for date
      setSortField(field);
      setSortOrder(field === 'uploadedAt' ? 'desc' : 'asc');
    }
  };

  const sortedDocuments = useMemo(() => {
    if (!sortField) return documents;

    return [...documents].sort((a, b) => {
      // Handle different field types
      if (sortField === 'name' || sortField === 'type') {
        const aValue = String(a[sortField]).toLowerCase();
        const bValue = String(b[sortField]).toLowerCase();
        
        return sortOrder === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      // Date comparison for uploadedAt
      if (sortField === 'uploadedAt') {
        const aDate = new Date(a[sortField]);
        const bDate = new Date(b[sortField]);
        
        return sortOrder === 'asc' 
          ? aDate.getTime() - bDate.getTime()
          : bDate.getTime() - aDate.getTime();
      }
      
      // Fallback for other fields
      return 0;
    });
  }, [documents, sortField, sortOrder]);

  return {
    sortField,
    sortOrder,
    handleSort,
    sortedDocuments
  };
};
