
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Document } from '@/types/vendor-vault';

export const useBulkDelete = () => {
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  const deleteDocuments = async (documentIds: string[]) => {
    if (!documentIds.length) return { success: false, error: 'No documents selected' };

    try {
      setIsDeleting(true);
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error('Authentication required');
      }

      // Delete documents from database
      const { error: deleteError } = await supabase
        .from('vendor_documents')
        .delete()
        .eq('user_id', user.id)
        .in('id', documentIds);

      if (deleteError) {
        throw deleteError;
      }

      toast({
        title: "Documents deleted",
        description: `Successfully deleted ${documentIds.length} document(s)`,
        variant: "default",
      });

      return { success: true };
    } catch (error: any) {
      console.error('Error deleting documents:', error);
      toast({
        title: "Delete failed",
        description: error.message || "Failed to delete documents",
        variant: "destructive",
      });
      return { success: false, error: error.message };
    } finally {
      setIsDeleting(false);
    }
  };

  const deleteSingleDocument = async (documentId: string) => {
    return await deleteDocuments([documentId]);
  };

  return {
    deleteDocuments,
    deleteSingleDocument,
    isDeleting
  };
};
