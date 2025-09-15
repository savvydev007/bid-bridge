
import { useState, useEffect } from 'react';
import { KnowledgeItem, KnowledgeItemType } from '@/types/risk-shield';
import { toast } from 'sonner';

// Mock data for knowledge items until database is set up
const mockKnowledgeItems: KnowledgeItem[] = [
  {
    id: '1',
    user_id: 'mock-user',
    title: 'RFP Response Best Practices',
    content: 'Essential guidelines for creating compelling RFP responses...',
    item_type: 'document',
    category: 'Best Practices',
    tags: ['rfp', 'response', 'guidelines'],
    is_bookmarked: true,
    rating: 4.5,
    metadata: {},
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    user_id: 'mock-user',
    title: 'Deadline Management Checklist',
    content: 'Critical steps to manage tight proposal deadlines...',
    item_type: 'checklist',
    category: 'Project Management',
    tags: ['deadline', 'checklist', 'management'],
    is_bookmarked: false,
    rating: 4.0,
    metadata: {},
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const useKnowledgeItems = () => {
  const [items, setItems] = useState<KnowledgeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setItems(mockKnowledgeItems);
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to fetch knowledge items');
    } finally {
      setLoading(false);
    }
  };

  const createItem = async (itemData: Omit<KnowledgeItem, 'id' | 'user_id' | 'created_at' | 'updated_at'>): Promise<KnowledgeItem | null> => {
    try {
      const newItem: KnowledgeItem = {
        ...itemData,
        id: Date.now().toString(),
        user_id: 'mock-user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      
      setItems(prev => [newItem, ...prev]);
      toast.success('Knowledge item created successfully');
      return newItem;
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to create knowledge item');
      return null;
    }
  };

  const updateItem = async (id: string, updates: Partial<KnowledgeItem>): Promise<boolean> => {
    try {
      setItems(prev => prev.map(item => 
        item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item
      ));
      toast.success('Knowledge item updated successfully');
      return true;
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to update knowledge item');
      return false;
    }
  };

  const deleteItem = async (id: string): Promise<boolean> => {
    try {
      setItems(prev => prev.filter(item => item.id !== id));
      toast.success('Knowledge item deleted successfully');
      return true;
    } catch (err: any) {
      setError(err.message);
      toast.error('Failed to delete knowledge item');
      return false;
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return {
    items,
    loading,
    error,
    createItem,
    updateItem,
    deleteItem,
    refetch: fetchItems
  };
};
