
// eslint-disable-next-line import/no-restricted-paths
// Do NOT import from 'bid-navigator-old' or reference 'bid-navigator-old' anywhere in this file.
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { GapTab, ProjectInfo, TocItem, RequirementItem, TimelineItem, ActionItem, BidEligibilityItem, SubmissionFormatItem, EvaluationCriteriaItem, ClarificationProcessItem, ContactDetailItem, PricingInfoItem, RequiredFormItem, PostSubmissionItem } from './types';
import { analyzeDocumentContent } from './document-analyzer';
import { getFallbackData } from './document-analyzer/fallbackData';
import { generateGAP } from './utils/gapGenerationProcess';
import { supabase } from '@/integrations/supabase/client';
import { BidProject, KnowledgeBankDocument } from '@/contexts/bid-navigator/types';

export const useGoalActionPlan = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<GapTab>('overview');
  const [analyzedData, setAnalyzedData] = useState<any>(null);
  const [mainDocument, setMainDocument] = useState<KnowledgeBankDocument | null>(null);
  const [analysisAttempted, setAnalysisAttempted] = useState(false);
  const [selectedBidProject, setSelectedBidProject] = useState<BidProject | null>(null);
  
  // Use fallback data initially
  const fallbackData = getFallbackData();
  
  const [projectInfo, setProjectInfo] = useState<ProjectInfo>(fallbackData.basicInfo);
  const [tocData, setTocData] = useState<TocItem[]>(fallbackData.tocData);
  const [requirements, setRequirements] = useState<RequirementItem[]>(fallbackData.requirements);
  const [timeline, setTimeline] = useState<TimelineItem[]>(fallbackData.timeline);
  const [bidEligibility, setBidEligibility] = useState<BidEligibilityItem[]>(fallbackData.bidEligibility);
  const [submissionFormat, setSubmissionFormat] = useState<SubmissionFormatItem[]>(fallbackData.submissionFormat);
  const [evaluationCriteria, setEvaluationCriteria] = useState<EvaluationCriteriaItem[]>(fallbackData.evaluationCriteria);
  const [clarificationProcess, setClarificationProcess] = useState<ClarificationProcessItem[]>(fallbackData.clarificationProcess);
  const [contactDetails, setContactDetails] = useState<ContactDetailItem[]>(fallbackData.contactDetails);
  const [pricingInfo, setPricingInfo] = useState<PricingInfoItem[]>(fallbackData.pricingInfo);
  const [requiredForms, setRequiredForms] = useState<RequiredFormItem[]>(fallbackData.requiredForms);
  const [postSubmission, setPostSubmission] = useState<PostSubmissionItem[]>(fallbackData.postSubmission);
  const [actionItems, setActionItems] = useState<ActionItem[]>(fallbackData.actionItems);
  
  const { uploadedDocuments, selectedProjectId, bidProjects } = useBidNavigator();
  
  // Load the selected project whenever selectedProjectId changes
  useEffect(() => {
    if (selectedProjectId) {
      // console.log("Loading data for project:", selectedProjectId);
      const project = bidProjects.find(p => p.id === selectedProjectId);
      if (project) {
        setSelectedBidProject(project);
        loadProjectAnalysis(selectedProjectId);
      }
    } else {
      setSelectedBidProject(null);
      setAnalyzedData(null);
      setIsGenerated(false);
    }
  }, [selectedProjectId, bidProjects]);
  
  // Function to load existing analysis from goal_action_plans
  const loadProjectAnalysis = async (projectId: string) => {
    try {
      const { data, error } = await supabase
        .from('goal_action_plans')
        .select('*')
        .eq('bid_project_id', projectId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
        
      if (error) {
        console.error('Error loading project analysis:', error);
        return;
      }
      
      if (data && data.generated_data) {
        // console.log('Found existing analysis:', data.id);
        // Check if the data is a string (needs parsing) or an object
        let parsedData;
        try {
          parsedData = typeof data.generated_data === 'string' 
            ? JSON.parse(data.generated_data) 
            : data.generated_data;
            
          // console.log('Analysis data loaded, sections available:', Object.keys(parsedData));
          setAnalyzedData(parsedData);
          setIsGenerated(true);
          
          // Also update the UI state with the analyzed data
          updateUIWithAnalyzedData(parsedData);
        } catch (parseError) {
          console.error('Error parsing analysis data:', parseError);
          toast.error('Error loading analysis data', { 
            description: 'The saved analysis could not be loaded properly'
          });
        }
      } else {
        // console.log('No existing analysis found for project:', projectId);
        setIsGenerated(false);
      }
    } catch (err) {
      console.error('Error in loadProjectAnalysis:', err);
    }
  };
  
  // Update UI state with the analyzed data
  const updateUIWithAnalyzedData = (data: any) => {
    if (!data) {
      console.warn('No document data found');
      return;
    }
    
    // console.log('Updating UI with analyzed data. Available data:', Object.keys(data));
    
    // Extract basic information - try multiple possible paths
    const basicInfo = data.basicInfo || data.basicInformation || {};
    const solicitationDetails = data.solicitationDetails || {};
    const importantDates = data.importantDates || {};
    
    setProjectInfo({
      title: basicInfo.title || solicitationDetails.title || data.title || '',
      agency: basicInfo.agency || solicitationDetails.agency || data.agency || '',
      rfpNumber: basicInfo.rfpNumber || solicitationDetails.rfpNumber || data.solicitationNumber || '',
      deadline: basicInfo.deadline || importantDates?.submissionDeadline || solicitationDetails.closingDate || '',
    });
    
    // Set other data if available - try multiple possible paths
    if (data.requirements || data.scopeOfWork?.requirements) 
      setRequirements(Array.isArray(data.requirements) ? data.requirements : 
                      Array.isArray(data.scopeOfWork?.requirements) ? data.scopeOfWork.requirements : []);
    
    if (data.timeline || data.importantDates?.timeline) 
      setTimeline(Array.isArray(data.timeline) ? data.timeline : 
                  Array.isArray(data.importantDates?.timeline) ? data.importantDates.timeline : []);
    
    if (data.tableOfContents) 
      setTocData(Array.isArray(data.tableOfContents) ? data.tableOfContents : []);
    
    if (data.bidEligibility?.requirements || data.bidEligibility) 
      setBidEligibility(Array.isArray(data.bidEligibility) ? data.bidEligibility : 
                        Array.isArray(data.bidEligibility?.requirements) ? data.bidEligibility.requirements : []);
    
    if (data.submissionFormat || data.submissionRequirements?.format) 
      setSubmissionFormat(Array.isArray(data.submissionFormat) ? data.submissionFormat : 
                          Array.isArray(data.submissionRequirements?.format) ? data.submissionRequirements.format : []);
    
    if (data.evaluationCriteria?.criteria || data.evaluationCriteria) 
      setEvaluationCriteria(Array.isArray(data.evaluationCriteria) ? data.evaluationCriteria : 
                            Array.isArray(data.evaluationCriteria?.criteria) ? data.evaluationCriteria.criteria : []);
    
    if (data.clarificationProcess || data.submissionRequirements?.clarificationProcess) 
      setClarificationProcess(Array.isArray(data.clarificationProcess) ? data.clarificationProcess : 
                              Array.isArray(data.submissionRequirements?.clarificationProcess) ? data.submissionRequirements.clarificationProcess : []);
    
    if (data.contactDetails || data.contactInformation?.contacts) 
      setContactDetails(Array.isArray(data.contactDetails) ? data.contactDetails : 
                        Array.isArray(data.contactInformation?.contacts) ? data.contactInformation.contacts : []);
    
    if (data.pricingInfo || data.termsAndConditions?.pricingInfo) 
      setPricingInfo(Array.isArray(data.pricingInfo) ? data.pricingInfo : 
                     Array.isArray(data.termsAndConditions?.pricingInfo) ? data.termsAndConditions.pricingInfo : []);
    
    if (data.requiredForms || data.submissionRequirements?.requiredForms) 
      setRequiredForms(Array.isArray(data.requiredForms) ? data.requiredForms : 
                       Array.isArray(data.submissionRequirements?.requiredForms) ? data.submissionRequirements.requiredForms : []);
    
    if (data.postSubmission || data.termsAndConditions?.postSubmission) 
      setPostSubmission(Array.isArray(data.postSubmission) ? data.postSubmission : 
                        Array.isArray(data.termsAndConditions?.postSubmission) ? data.termsAndConditions.postSubmission : []);
    
    if (data.actionItems) 
      setActionItems(Array.isArray(data.actionItems) ? data.actionItems : []);
  };
  
  const handleGenerateGAP = async () => {
    if (!selectedProjectId || !mainDocument) {
      toast.error('Project and main document are required', {
        description: 'Please select a project and upload a document'
      });
      return;
    }
    
    setIsGenerating(true);
    setGenerationProgress(0);
    setAnalysisAttempted(true);
    
    try {
      // Generate the GAP using the edge function
      const result = await generateGAP(
        selectedProjectId,
        mainDocument.id,
        setGenerationProgress
      );
      
      if (result.success) {
        // Load the newly generated analysis
        await loadProjectAnalysis(selectedProjectId);
        setIsGenerated(true);
        toast.success('Goal Action Plan generated successfully!');
      } else {
        toast.error('Failed to generate Goal Action Plan', {
          description: result.message || 'An unexpected error occurred'
        });
      }
    } catch (error: any) {
      console.error('Error generating GAP:', error);
      toast.error('Failed to generate Goal Action Plan', {
        description: error.message || 'An unexpected error occurred'
      });
    } finally {
      setIsGenerating(false);
      setGenerationProgress(100);
    }
  };
  
  const handleRefreshSection = async (sectionType: string) => {
    toast.info(`Refreshing ${sectionType} section`, {
      description: 'This may take a moment to update'
    });
    // In a real implementation, this would call the analyze-gap-section edge function
  };
  
  const handleDownload = () => {
    toast.success('Downloading Goal Action Plan', {
      description: 'Your GAP document is being prepared for download.'
    });
    // In a real app, this would create and download a PDF or DOCX file
  };
  
  const clearSelectedProject = () => {
    setSelectedBidProject(null);
    setAnalyzedData(null);
    setIsGenerated(false);
  };
  
  return {
    isGenerating,
    isGenerated,
    generationProgress,
    activeTab,
    setActiveTab,
    handleGenerateGAP,
    handleDownload,
    projectInfo,
    tocData,
    requirements,
    timeline,
    actionItems,
    uploadedDocuments,
    postSubmission,
    bidEligibility,
    submissionFormat,
    evaluationCriteria,
    clarificationProcess,
    contactDetails,
    pricingInfo,
    requiredForms,
    analyzedData,
    mainDocument,
    analysisAttempted,
    handleRefreshSection,
    setMainDocument,
    selectedBidProject,
    clearSelectedProject
  };
};
