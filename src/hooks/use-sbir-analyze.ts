import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { SolicitationDetailsData, createEmptySolicitationDetails } from '@/services/solicitation-analyzer';

interface SolicitationAnalyzerOptions {
  projectId: string | null;
  documentId: string | null;
}

export const useSBIRAnalyze = ({ projectId, documentId }: SolicitationAnalyzerOptions) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [solicitationData, setSolicitationData] = useState<SolicitationDetailsData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Load solicitation details when component mounts or projectId/documentId changes
  useEffect(() => {
    if (projectId && documentId) {
      loadSolicitationDetails();
    }
  }, [projectId, documentId]);

  const loadSolicitationDetails = async () => {
    if (!projectId || !documentId) {
      console.warn('Missing projectId or documentId');
      return;
    }

    setProgress(10);
    // console.log(`Attempting to load solicitation details for project: ${projectId}, document: ${documentId}`);

    try {
      const { data, error } = await supabase
        .from('sbir_grant_details')
        .select('details, created_at')
        .eq('project_id', projectId)
        .eq('document_id', documentId)
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error('Error fetching solicitation details:', error);
        setError(`Failed to load solicitation details: ${error.message}`);
        setProgress(0);
        return;
      }

      setProgress(50);

      if (data && data.details) {
        // console.log('Found existing solicitation details, created at:', data.created_at);
        
        // Safely handle type conversion
        try {
          // First cast to unknown to bypass TypeScript's type checking
          const parsedData = data.details as unknown;
          
          // Then validate the data structure before casting to SolicitationDetailsData
          if (isValidSolicitationData(parsedData)) {
            // Transform the data to match our frontend structure if needed
            setSolicitationData(parsedData as SolicitationDetailsData);
            setIsLoaded(true);
            setProgress(100);
            // console.log('Successfully loaded solicitation details from database');
          } else {
            console.error('Invalid solicitation data structure');
            setSolicitationData(createEmptySolicitationDetails());
            setIsLoaded(false);
            setProgress(0);
          }
        } catch (err) {
          console.error('Error parsing solicitation data:', err);
          setSolicitationData(createEmptySolicitationDetails());
          setIsLoaded(false);
          setProgress(0);
        }
      } else {
        // console.log('No existing solicitation details found, will need to analyze document');
        setIsLoaded(true);
        setProgress(0);
      }
    } catch (err) {
      console.error('Error in loadSolicitationDetails:', err);
      setError(`An unexpected error occurred: ${err instanceof Error ? err.message : String(err)}`);
      setProgress(0);
    }
  };

  const analyzeDocument = useCallback(async () => {
    if (!projectId || !documentId) {
      setError('Missing project ID or document ID');
      return;
    }

    setIsAnalyzing(true);
    setProgress(10);
    setError(null);
    let progressTimer: NodeJS.Timeout | null = null;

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

      // Start progress timer
      let currentProgress = 30;
      progressTimer = setInterval(() => {
        if (currentProgress < 90) {
          currentProgress += 2; // Increment by 2% every second
          setProgress(currentProgress);
        }
      }, 1000); // Update every second

      const { data, error } = await supabase.functions.invoke('analyze-sbir-grants', {
        body: {
          fileUrl: documentData.file_url,
          projectId,
          documentId,
          documentName: documentData.file_name,
          documentType: documentData.document_type
        }
      });

      if (error) {
        throw new Error(`Edge function error: ${error.message}`);
      }

      if (!data || !data.success) {
        throw new Error('Failed to analyze document content');
      }

      // Clear the progress timer before setting final progress
      if (progressTimer) {
        clearInterval(progressTimer);
        progressTimer = null;
      }

      setProgress(90);

      // Validate the returned data before setting it
      if (isValidSolicitationData(data.data)) {
        setSolicitationData(data.data);
        setIsLoaded(true);
      } else {
        console.error('Invalid data returned from edge function:', data.data);
        throw new Error('Invalid solicitation data structure received from analysis');
      }
      
      setProgress(100);
      toast.success('Solicitation details analyzed successfully');
    } catch (err: any) {
      console.error('Error analyzing document:', err);
      setError(err.message);
      toast.error(`Error analyzing document: ${err.message}`);
    } finally {
      // Clean up the progress timer if it exists
      if (progressTimer) {
        clearInterval(progressTimer);
      }
      setIsAnalyzing(false);
    }
  }, [projectId, documentId]);

  // More flexible validation function that checks if it's an object with expected structure
  const isValidSolicitationData = (data: unknown): data is SolicitationDetailsData => {
    if (!data || typeof data !== 'object') return false;
    
    const dataObj = data as Record<string, unknown>;
    
    // Look for common sections we expect in the data
    const expectedSections = [
      'researchObjectivesAndTechnicalFocus',
      'principalInvestigatorAndTeam',
      'workPlanAndMilestones',
      'commercializationPlan',
      'sbirSpecificCertifications',
      'agencySpecificForms',
      'humanSubjectsCompliance',
      'technicalAssistance',
      'requiredAttachments',
      'priorAwards',
      'registrationAndSubmission',
      'budgetConstraints',
      'dualUseAndSecurity',
      'phaseIIICommercialization',
      'resubmissionPolicies',
      'reviewerScoring',
      'reportingAndPostAward'
    ];
    
    // Check if at least some expected sections exist
    const foundSections = expectedSections.filter(section => 
      section in dataObj && 
      dataObj[section] !== null &&
      typeof dataObj[section] === 'object'
    );
    
    // Consider it valid if we found at least some of the expected sections
    return foundSections.length > 0;
  };

  return {
    isAnalyzing,
    isLoaded,
    solicitationData,
    analyzeDocument,
    error,
    progress
  };
};