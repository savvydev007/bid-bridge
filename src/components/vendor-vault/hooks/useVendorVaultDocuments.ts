
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Document } from '@/types/vendor-vault';
import { useToast } from '@/components/ui/use-toast';

export const useVendorVaultDocuments = () => {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchDocuments = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error('Authentication required');
      }

      const { data, error: fetchError } = await supabase
        .from('vendor_documents')
        .select('*')
        .eq('user_id', user.id)
        .order('uploaded_at', { ascending: false });

      if (fetchError) {
        throw fetchError;
      }

      // Transform the data to match the Document interface
      const transformedDocuments: Document[] = (data || []).map((doc) => ({
        id: doc.id,
        name: doc.name,
        fileName: doc.file_name,
        fileType: doc.file_type,
        fileUrl: doc.file_url,
        fileSize: doc.file_size,
        type: doc.type,
        description: doc.description,
        uploadedAt: doc.uploaded_at,
        userId: doc.user_id
      }));

      setDocuments(transformedDocuments);
    } catch (err: any) {
      console.error('Error fetching documents:', err);
      setError(err.message);
      toast({
        title: "Error loading documents",
        description: err.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  return {
    documents,
    isLoading,
    error,
    refetch: fetchDocuments
  };
};
