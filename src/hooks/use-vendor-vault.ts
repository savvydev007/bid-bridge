
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface VendorDocument {
  id: string;
  name: string;
  type: string;
  file_url: string;
  file_name: string;
  file_size: number;
  file_type: string;
  uploaded_at: string;
  description?: string; // Add optional description property
}

export const useVendorVault = () => {
  const [vendorDocuments, setVendorDocuments] = useState<VendorDocument[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendorDocuments();
  }, []);

  const fetchVendorDocuments = async () => {
    try {
      setLoading(true);
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setVendorDocuments([]);
        return;
      }

      const { data, error } = await supabase
        .from('vendor_documents')
        .select('*')
        .eq('user_id', user.id)
        .order('uploaded_at', { ascending: false });

      if (error) {
        console.error('Error fetching vendor documents:', error);
        return;
      }

      setVendorDocuments(data || []);
    } catch (error) {
      console.error('Error in fetchVendorDocuments:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    vendorDocuments,
    loading,
    refetch: fetchVendorDocuments
  };
};
