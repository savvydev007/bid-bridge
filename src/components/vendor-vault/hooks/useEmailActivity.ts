
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

interface EmailLog {
  id: string;
  recipients: string[];
  subject: string;
  message?: string;
  delivery_method: 'links' | 'attachments';
  status: 'sent' | 'failed' | 'pending';
  error_message?: string;
  sent_at: string;
  email_document_attachments: Array<{
    id: string;
    document_name: string;
    file_size: number;
  }>;
}

interface Filters {
  dateRange: string;
  status: string;
  deliveryMethod: string;
  search: string;
}

export const useEmailActivity = (filters: Filters) => {
  const [emailLogs, setEmailLogs] = useState<EmailLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchEmailActivity = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error('Authentication required');
      }

      let query = supabase
        .from('email_logs')
        .select(`
          id,
          recipients,
          subject,
          message,
          delivery_method,
          status,
          error_message,
          sent_at,
          email_document_attachments (
            id,
            document_name,
            file_size
          )
        `)
        .eq('user_id', user.id)
        .order('sent_at', { ascending: false });

      // Apply filters
      if (filters.status) {
        query = query.eq('status', filters.status);
      }

      if (filters.deliveryMethod) {
        query = query.eq('delivery_method', filters.deliveryMethod);
      }

      if (filters.dateRange) {
        const now = new Date();
        let startDate: Date;

        switch (filters.dateRange) {
          case 'today':
            startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            break;
          case 'week':
            startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            break;
          case 'month':
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            break;
          case 'quarter':
            const quarter = Math.floor(now.getMonth() / 3);
            startDate = new Date(now.getFullYear(), quarter * 3, 1);
            break;
          default:
            startDate = new Date(0);
        }

        query = query.gte('sent_at', startDate.toISOString());
      }

      const { data, error: fetchError } = await query;

      if (fetchError) {
        throw fetchError;
      }

      let filteredData = data || [];

      // Apply search filter on client side for complex text search
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredData = filteredData.filter((log) => 
          log.subject.toLowerCase().includes(searchTerm) ||
          log.recipients.some(recipient => recipient.toLowerCase().includes(searchTerm)) ||
          log.email_document_attachments.some(doc => 
            doc.document_name.toLowerCase().includes(searchTerm)
          )
        );
      }

      // Ensure proper typing by casting delivery_method and status
      const typedData: EmailLog[] = filteredData.map(log => ({
        ...log,
        delivery_method: log.delivery_method as 'links' | 'attachments',
        status: log.status as 'sent' | 'failed' | 'pending'
      }));

      setEmailLogs(typedData);
    } catch (err: any) {
      console.error('Error fetching email activity:', err);
      setError(err.message);
      toast({
        title: "Error loading email activity",
        description: err.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmailActivity();
  }, [filters]);

  return {
    emailLogs,
    isLoading,
    error,
    refetch: fetchEmailActivity
  };
};
