
import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { SolicitationDetailsData, createEmptySolicitationDetails, FieldDetail } from './index';

export const useSolicitation = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [solicitationData, setSolicitationData] = useState<SolicitationDetailsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const analyzeDocument = useCallback(async (documentId: string) => {
    if (!documentId) {
      setError('Missing document ID');
      return;
    }

    setIsAnalyzing(true);
    setProgress(10);
    setError(null);

    try {
      const { data: documentData, error: documentError } = await supabase
        .from('knowledge_bank_documents')
        .select('file_name, document_type, file_url')
        .eq('id', documentId)
        .maybeSingle();

      if (documentError) {
        throw new Error(`Error fetching document details: ${documentError.message}`);
      }

      if (!documentData || !documentData.file_url) {
        throw new Error('No document URL available for analysis');
      }

      setProgress(30);
      
      // In a real implementation, this would call the analyze-solicitation-details edge function
      // passing the file_url instead of content
      const emptyData = createEmptySolicitationDetails();
      
      // For now, just set some example data
      if (emptyData.basic.title) {
        emptyData.basic.title = { 
          value: documentData.file_name || 'Unknown Document', 
          source: 'File metadata' 
        };
      }
      
      if (emptyData.basic.solicitationType) {
        emptyData.basic.solicitationType = { 
          value: documentData.document_type || 'RFP', 
          source: 'File metadata' 
        };
      }
      
      setSolicitationData(emptyData);
      setProgress(100);
      toast.success('Solicitation details analyzed successfully');
    } catch (err: any) {
      console.error('Error analyzing document:', err);
      setError(err.message);
      toast.error(`Error analyzing document: ${err.message}`);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  return {
    isAnalyzing,
    solicitationData,
    analyzeDocument,
    error,
    progress
  };
};
