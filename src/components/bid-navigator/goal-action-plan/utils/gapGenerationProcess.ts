import { toast } from 'sonner';
import { UploadedDocument, KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import { supabase } from '@/integrations/supabase/client';

/**
 * Progress timer that smoothly animates progress from start to end over a specified duration
 */
const progressTimer = (
  startProgress: number,
  endProgress: number,
  timerLimit: number,
  setProgress: (value: number) => void
): NodeJS.Timeout => {
  const startTime = Date.now();
  const progressRange = endProgress - startProgress;
  
  return setInterval(() => {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(
      startProgress + Math.floor((elapsed / timerLimit) * progressRange),
      endProgress
    );
    setProgress(progress);
  }, 100);
};

/**
 * Handles the main GAP generation process by calling the edge functions
 */
export const generateGAP = async (
  projectId: string,
  documentId: string,
  setGenerationProgress: (value: number) => void
) => {
  if (!projectId || !documentId) {
    throw new Error('Project ID and Document ID are required');
  }
  
  try {
    // Get the document metadata first
    const { data: document, error: docError } = await supabase
      .from("knowledge_bank_documents")
      .select("*")
      .eq("id", documentId)
      .single();
      
    if (docError || !document) {
      const errorMessage = docError?.message || 'Document not found';
      console.error('Document fetch error:', errorMessage);
      throw new Error('Failed to fetch document: ' + errorMessage);
    }
    
    // Verify that we have a file URL to analyze
    if (!document.file_url) {
      console.error('Document file URL is missing');
      toast.error('Document file URL is missing', {
        description: 'Please ensure the document has a valid file URL'
      });
      throw new Error('Document file URL is missing');
    }
    
    // console.log(`Processing document: ${document.file_name}, file URL: ${document.file_url}`);
    
    // Step 1: Document Analysis
    setGenerationProgress(20);
    // console.log('Calling analyze-rfp function with document URL');
    
    // Start progress animation
    const progressInterval = progressTimer(20, 80, 30000, setGenerationProgress);
    
    const analyzeResponse = await supabase.functions.invoke('analyze-rfp', {
      body: {
        projectId,
        documentId,
        fileUrl: document.file_url,
        documentType: document.document_type || 'RFP',
        action: 'extract-details'
      }
    });
    
    if (!analyzeResponse.data || analyzeResponse.error) {
      const errorMessage = analyzeResponse.error?.message || 
                         (analyzeResponse.data ? JSON.stringify(analyzeResponse.data) : 'Unknown error');
      console.error('Analyze-RFP function error:', errorMessage);
      clearInterval(progressInterval);
      throw new Error('Document analysis failed: ' + errorMessage);
    }
    
    // console.log('Document analysis response:', analyzeResponse.data);
    clearInterval(progressInterval);
    setGenerationProgress(80);
    
    // Store the generated GAP data in the database
    const { error: gapError } = await supabase
      .from('goal_action_plans')
      .insert({
        bid_project_id: projectId,
        document_id: documentId,
        generated_data: analyzeResponse.data.data,
        status: 'completed'
      })
      .select()
      .single();
      
    if (gapError) {
      console.error('Error storing Goal Action Plan:', gapError);
      throw new Error('Failed to store Goal Action Plan: ' + gapError.message);
    }
    
    // Verify the GAP was created
    const { data: goalActionPlan, error: fetchError } = await supabase
      .from('goal_action_plans')
      .select('*')
      .eq('bid_project_id', projectId)
      .order('created_at', { ascending: false })
      .limit(1);
      
    if (fetchError) {
      console.error('Error fetching generated GAP:', fetchError);
      throw new Error('Failed to retrieve generated GAP: ' + fetchError.message);
    }
    
    if (!goalActionPlan || goalActionPlan.length === 0) {
      console.error('No GAP found after generation');
      throw new Error('No Goal Action Plan was generated');
    }
    
    setGenerationProgress(100);
    
    return {
      success: true,
      message: 'Goal Action Plan generated successfully',
      goalActionPlanId: goalActionPlan[0].id
    };
  } catch (error) {
    console.error('Error generating GAP:', error);
    setGenerationProgress(0);
    throw error;
  }
};
