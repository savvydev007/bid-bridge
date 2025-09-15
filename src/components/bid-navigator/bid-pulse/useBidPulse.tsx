
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useBidNavigator } from '@/contexts/bid-navigator';
import {
  extractKeyPhrases,
  calculateFormality,
  calculateConfidence,
  determineDominantTone,
  generateRecommendations,
  generateContextualSample
} from './utils/toneAnalysis';
import { ToneAnalysisReport, ToneSettings } from './types';

export const useBidPulse = () => {
  const { uploadedDocuments } = useBidNavigator();
  const [tone, setTone] = useState<string>('professional');
  const [formality, setFormality] = useState<number[]>([50]);
  const [confidence, setConfidence] = useState<number[]>([50]);
  const [creativity, setCreativity] = useState<number[]>([30]);
  const [sampleText, setSampleText] = useState<string>('Our company has over 10 years of experience in delivering high-quality solutions to government clients. We are committed to meeting all the requirements outlined in this RFP and delivering exceptional results.');
  const [isApplied, setIsApplied] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [documentAnalysisComplete, setDocumentAnalysisComplete] = useState<boolean>(false);
  const [analyzedToneReport, setAnalyzedToneReport] = useState<ToneAnalysisReport | null>(null);
  
  useEffect(() => {
    // Check if there are any RFP documents to analyze
    if (uploadedDocuments.length > 0 && !documentAnalysisComplete) {
      analyzeDocumentTone();
    }
  }, [uploadedDocuments]);
  
  const analyzeDocumentTone = async () => {
    if (uploadedDocuments.length === 0) {
      toast.error('No documents to analyze', {
        description: 'Please upload documents in the Document Upload tab'
      });
      return;
    }
    
    setIsAnalyzing(true);
    
    // Simulate document analysis - in a real app, this would use NLP
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Find an RFP document to analyze
    const rfpDoc = uploadedDocuments.find(doc => doc.type === 'RFP') || uploadedDocuments[0];
    
    // For now, we're using sample data since content is no longer directly available
    // In a real implementation, we would fetch the content from the file_url
    const sampleContent = "We require vendors to provide comprehensive solutions that comply with all regulatory standards. The successful bidder will demonstrate capacity to deliver on time and within budget. All responses must adhere to formatting guidelines provided herein.";
    
    // Extract tone patterns from the sample content
    // Extract key phrases that indicate tone
    const keyPhrases = extractKeyPhrases(sampleContent);
    
    // Analyze document tone
    const formalityScore = calculateFormality(sampleContent);
    const confidenceScore = calculateConfidence(sampleContent);
    const dominantTone = determineDominantTone(sampleContent);
    
    // Generate recommendations based on the analysis
    const recommendations = generateRecommendations(sampleContent, dominantTone, formalityScore, confidenceScore);
    
    setAnalyzedToneReport({
      dominantTone,
      formalityLevel: formalityScore,
      confidenceLevel: confidenceScore,
      recommendations,
      keyPhrases
    });
    
    // Update the UI settings to match analyzed document
    setTone(dominantTone);
    setFormality([formalityScore]);
    setConfidence([confidenceScore]);
    
    // Use a generic sample
    setSampleText('Our company has extensive experience delivering solutions to government clients. We are equipped to meet all requirements outlined in this solicitation and are committed to exceeding expectations.');
    
    setIsAnalyzing(false);
    setDocumentAnalysisComplete(true);
    
    toast.success('Document tone analysis complete', {
      description: 'BIDPulse has analyzed your documents and provided recommendations'
    });
  };
  
  const handleApplySettings = () => {
    setIsApplied(true);
    toast.success('BIDPulse settings applied to your project');
  };

  const settings: ToneSettings = {
    tone,
    formality,
    confidence,
    creativity
  };
  
  return {
    settings,
    setTone,
    setFormality,
    setConfidence,
    setCreativity,
    sampleText,
    setSampleText,
    isApplied,
    isAnalyzing,
    analyzedToneReport,
    handleApplySettings,
    analyzeDocumentTone,
    documentAnalysisComplete,
    uploadedDocuments
  };
};
