
import { SmartMatchDocument } from '../types';
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';

export interface MatchReasons {
  certificationMatches: string[];
  keywordMatches: string[];
  phraseMatches: string[];
  workTypeMatch: boolean;
  unmatchedKeywords?: string[];
  industryMismatch?: boolean;
}

export interface DocumentSegment {
  title: string;
  content: string;
}

export interface ServiceAlignment {
  category: string;
  rfpService: string;
  vendorService: string;
  matchType: 'direct' | 'partial' | 'missing';
  explanation: string;
}

export interface EnhancedAnalysisResult {
  directive: 'PURSUE' | 'DO NOT PURSUE' | 'PURSUE WITH MODIFICATIONS';
  reasoning: string;
  parsedDocumentSummary: string;
  missingCapabilities: string[];
  strengths: string[];
  recommendations: string[];
  documentSegments: DocumentSegment[];
  fullParsedContent: string;
}

export interface AnalysisResponse {
  success: boolean;
  result?: {
    // Legacy fields for backward compatibility
    matchResult?: 'strong' | 'conditional' | 'poor' | 'undetermined';
    analysisStatus: 'success' | 'fallback' | 'error';
    reasoning: string;
    keyFactors?: string[];
    weaknesses?: string[];
    recommendations: string[];
    keyRequirements?: string[];
    matchReasons?: MatchReasons;
    industryMismatch?: boolean;
    rfpIndustry?: string;
    profileIndustry?: string;
    extractionMetadata?: {
      charCount: number;
      contentLength?: number;
      isLowConfidence?: boolean;
      method?: string;
      segmentsFound?: number;
    };
    
    // Enhanced fields
    directive?: 'PURSUE' | 'DO NOT PURSUE' | 'PURSUE WITH MODIFICATIONS';
    parsedDocumentSummary?: string;
    missingCapabilities?: string[];
    strengths?: string[];
    documentSegments?: DocumentSegment[];
    fullParsedContent?: string;
  };
  error?: string;
  extractedLength?: number;
  reason?: string;
}

export interface SmartMatchResult {
  id: string;
  createdAt: string;
  profileId: string;
  documentId: string;
  matchScore: number;
  matchDetails: {
    overview: string;
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
    matchReasons?: MatchReasons;
    industryMismatch?: boolean;
    rfpIndustry?: string;
    profileIndustry?: string;
    extractionMetadata?: {
      charCount: number;
      contentLength?: number;
      isLowConfidence?: boolean;
      method?: string;
      segmentsFound?: number;
    };
    displayStatus?: string;
    displayIcon?: string;
    subLabel?: string;
    analysisStatus?: 'success' | 'fallback' | 'error';
    
    // Enhanced fields
    directive?: 'PURSUE' | 'DO NOT PURSUE' | 'PURSUE WITH MODIFICATIONS';
    parsedDocumentSummary?: string;
    missingCapabilities?: string[];
    documentSegments?: DocumentSegment[];
    fullParsedContent?: string;
    
    // New fields for enhanced service comparison
    rfpSummary?: string;
    rfpServicesIdentified?: string[];
    vendorServicesOffered?: string[];
    serviceAlignment?: ServiceAlignment[];
    smartMatchScore?: {
      score: number;
      explanation: string;
    };
  };
  keyRequirements: string[];
}

export interface MockDataOptions {
  matchStrength?: 'strong' | 'conditional' | 'poor';
}

export const validateProfileForAnalysis = (profile: SmartMatchProfile | null): { isValid: boolean; errorMessage?: string } => {
  if (!profile) {
    return { isValid: false, errorMessage: 'Missing company information' };
  }
  
  const missingFields = [];
  
  if (!profile.companyDescription || profile.companyDescription.trim() === '') {
    missingFields.push('Company Description');
  }
  
  if (!profile.servicesOffered || profile.servicesOffered.trim() === '') {
    missingFields.push('Services/Products Offered');
  }
  
  if (!profile.workType || profile.workType.trim() === '') {
    missingFields.push('Work Type');
  }
  
  if (missingFields.length > 0) {
    return { 
      isValid: false, 
      errorMessage: `Please complete the following required fields: ${missingFields.join(', ')}` 
    };
  }
  
  return { isValid: true };
};

export const validateDocumentForAnalysis = (document: SmartMatchDocument | null): { isValid: boolean; errorMessage?: string } => {
  if (!document) {
    return { isValid: false, errorMessage: 'Please upload a document for analysis' };
  }
  
  if (!document.fileUrl) {
    return { isValid: false, errorMessage: 'The uploaded document has no accessible URL' };
  }
  
  return { isValid: true };
};
