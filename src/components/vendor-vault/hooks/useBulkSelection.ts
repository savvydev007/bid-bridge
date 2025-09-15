
import { useState, useCallback } from 'react';
import { Document } from '@/types/vendor-vault';

export const useBulkSelection = (documents: Document[]) => {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const toggleItem = useCallback((id: string) => {
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedItems(new Set(documents.map(doc => doc.id)));
  }, [documents]);

  const deselectAll = useCallback(() => {
    setSelectedItems(new Set());
  }, []);

  const toggleAll = useCallback(() => {
    if (selectedItems.size === documents.length) {
      deselectAll();
    } else {
      selectAll();
    }
  }, [selectedItems.size, documents.length, selectAll, deselectAll]);

  const isSelected = useCallback((id: string) => selectedItems.has(id), [selectedItems]);

  const isAllSelected = selectedItems.size === documents.length && documents.length > 0;
  const isSomeSelected = selectedItems.size > 0 && selectedItems.size < documents.length;

  return {
    selectedItems,
    toggleItem,
    selectAll,
    deselectAll,
    toggleAll,
    isSelected,
    isAllSelected,
    isSomeSelected,
    selectedCount: selectedItems.size,
    clearSelection: deselectAll
  };
};
