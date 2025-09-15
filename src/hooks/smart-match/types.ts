
// Standardized SmartMatchDocument interface with both camelCase and snake_case for compatibility
export interface SmartMatchDocument {
  id: string;
  userId?: string; // Added for consistency
  fileName: string;
  file_name: string; // For backward compatibility
  fileType: string;
  file_type: string; // For backward compatibility
  fileUrl: string;
  file_url: string; // For backward compatibility
  fileSize: number;
  file_size: number; // For backward compatibility
  uploadedAt: string;
  uploaded_at: string; // For backward compatibility
  updatedAt?: string;
  updated_at?: string; // For backward compatibility
  content?: string; // Made optional for backward compatibility
}

// Function to check if a document has valid content for analysis
export const hasValidDocumentContent = (document: SmartMatchDocument | null): boolean => {
  if (!document) {
    return false;
  }
  
  // Check if document has a file URL
  if (!document.fileUrl && !document.file_url) {
    return false;
  }
  
  return true;
};

// Re-export the truncateContentIfNeeded function for backward compatibility
export const truncateContentIfNeeded = (content?: string, maxLength: number = 10000): string => {
  if (!content) return '';
  return content.length > maxLength ? content.substring(0, maxLength) + '...' : content;
};

// Export other types for compatibility
export interface SmartMatchProfileData {
  id: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  company_description?: string;
  services_offered?: string;
  work_type?: string;
  naics_codes?: string[];
  certifications?: string[];
  preferred_locations?: string[];
}

export interface SmartMatchResult {
  id: string;
  score: number;
  document_id: string;
  created_at: string;
  highlights: any[];
}
