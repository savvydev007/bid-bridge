
import { supabase } from '@/integrations/supabase/client';
import { KnowledgeBankDocument } from '../types';

// Fetch all documents for a specific project
export const getProjectDocuments = async (projectId: string): Promise<KnowledgeBankDocument[]> => {
  try {
    const { data, error } = await supabase
      .from('knowledge_bank_documents')
      .select('*')
      .eq('bid_project_id', projectId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    return data || [];
  } catch (error) {
    console.error('Error fetching project documents:', error);
    return [];
  }
};

// Fetch the main document for a project
export const getMainDocument = async (projectId: string): Promise<KnowledgeBankDocument | null> => {
  try {
    // First try to find a document explicitly marked as main
    const { data, error } = await supabase
      .from('knowledge_bank_documents')
      .select('*')
      .eq('bid_project_id', projectId)
      .eq('is_main_document', true)
      .limit(1);
    
    if (error) throw error;
    
    // If we found a main document, return it
    if (data && data.length > 0) {
      return data[0];
    }
    
    // If no document is marked as main, try to find an RFP/RFQ document
    const { data: rfpData, error: rfpError } = await supabase
      .from('knowledge_bank_documents')
      .select('*')
      .eq('bid_project_id', projectId)
      .in('document_type', ['RFP', 'RFQ'])
      .limit(1);
    
    if (rfpError) throw rfpError;
    
    // If we found an RFP/RFQ document, return it
    if (rfpData && rfpData.length > 0) {
      // Update this document to mark it as main
      const { error: updateError } = await supabase
        .from('knowledge_bank_documents')
        .update({ is_main_document: true })
        .eq('id', rfpData[0].id);
      
      if (updateError) {
        console.error('Error updating document as main:', updateError);
      }
      
      return rfpData[0];
    }
    
    // If no RFP/RFQ, get the first document of any type
    const { data: anyDoc, error: anyDocError } = await supabase
      .from('knowledge_bank_documents')
      .select('*')
      .eq('bid_project_id', projectId)
      .limit(1);
    
    if (anyDocError) throw anyDocError;
    
    if (anyDoc && anyDoc.length > 0) {
      return anyDoc[0];
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching main document:', error);
    return null;
  }
};
