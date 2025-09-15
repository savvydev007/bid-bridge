
import { supabase } from '@/integrations/supabase/client';
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { SmartMatchDocument } from '../types';
import { SmartMatchResult } from './types';

export const callAnalysisEdgeFunction = async (
  profile: SmartMatchProfile,
  document: SmartMatchDocument
) => {
  try {
    console.log('Enhanced SMARTMatch analysis request:', {
      workType: profile.workType,
      companyDescription: profile.companyDescription?.substring(0, 50) + '...',
      servicesOffered: profile.servicesOffered?.substring(0, 50) + '...',
      documentUrl: document.fileUrl || document.file_url,
      fileName: document.fileName || document.file_name
    });

    // Ensure we have the required fields with proper validation
    const fileUrl = document.fileUrl || document.file_url;
    if (!fileUrl) {
      throw new Error('Document URL is missing - cannot proceed with analysis');
    }

    // Prepare the request payload with the correct field names expected by the edge function
    const requestPayload = {
      fileUrl: fileUrl, // Edge function expects 'fileUrl'
      userRequirements: {
        companyDescription: profile.companyDescription || '',
        servicesOffered: profile.servicesOffered || '',
        workType: profile.workType || '',
        preferredLocations: profile.preferredLocations || [],
        certifications: profile.certifications || [],
        naicsCodes: profile.naicsCodes || []
      },
      fileName: document.fileName || document.file_name || 'unknown-document',
      documentId: document.id
    };

    console.log('📤 Sending payload to edge function:', {
      hasFileUrl: !!requestPayload.fileUrl,
      hasUserRequirements: !!requestPayload.userRequirements,
      userRequirementsKeys: Object.keys(requestPayload.userRequirements),
      fileName: requestPayload.fileName
    });

    const { data, error } = await supabase.functions.invoke('analyze-smart-match', {
      body: requestPayload
    });

    if (error) {
      console.error('Error calling enhanced analyze-smart-match:', error);
      return { success: false, error };
    }

    console.log('Enhanced SMARTMatch analysis response:', data);
    
    return { success: true, data, error: null };
  } catch (error) {
    console.error('Exception in callAnalysisEdgeFunction:', error);
    return { success: false, error, data: null };
  }
};

export const mapEdgeResponseToResult = (
  data: any,
  profile: SmartMatchProfile,
  document: SmartMatchDocument
): SmartMatchResult | null => {
  try {
    // Handle the case where the edge function returns an error
    if (!data || data.success === false) {
      console.error('Edge function returned error or no data:', data);
      return null;
    }

    // The edge function should return { success: true, result: { ... } }
    // If data.result exists, use it; otherwise assume data contains the result directly
    const result = data.result || data;
    
    // Handle match reasons with all required properties
    const phraseMatches = result.matchReasons?.phraseMatches || [];
    const keywordMatches = result.matchReasons?.keywordMatches || [];
    const certificationMatches = result.matchReasons?.certificationMatches || [];
    
    const matchReasons = {
      phraseMatches,
      keywordMatches,
      certificationMatches,
      workTypeMatch: result.matchReasons?.workTypeMatch || false
    };
    
    return {
      id: `${document.id}-${Date.now()}`,
      createdAt: new Date().toISOString(),
      profileId: profile.id || 'unknown',
      documentId: document.id,
      matchScore: result.matchScore || 0,
      matchDetails: {
        overview: result.overview || '',
        strengths: result.strengths || [],
        weaknesses: result.weaknesses || [],
        recommendations: result.recommendations || [],
        matchReasons,
        industryMismatch: result.industryMismatch,
        rfpIndustry: result.rfpIndustry,
        profileIndustry: result.profileIndustry,
        extractionMetadata: result.extractionMetadata,
        displayStatus: result.displayStatus,
        displayIcon: result.displayIcon,
        subLabel: result.subLabel,
        analysisStatus: result.analysisStatus || 'success',
        directive: result.directive,
        parsedDocumentSummary: result.parsedDocumentSummary,
        missingCapabilities: result.missingCapabilities,
        documentSegments: result.documentSegments,
        fullParsedContent: result.fullParsedContent
      },
      keyRequirements: result.keyRequirements || []
    };
  } catch (error) {
    console.error('Error mapping edge response to result:', error);
    return null;
  }
};
