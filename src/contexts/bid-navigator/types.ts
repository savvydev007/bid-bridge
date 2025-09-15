
// File relevant types only - don't modify any other types in this file
export interface UploadedDocument {
  id: string;
  name: string;
  type: string; // Document type classification (RFP, RFQ, etc.)
  file: File; // The actual uploaded file
  size: number;
  uploadDate: Date;
  file_url: string;
  isMainDocument: boolean; // Changed from optional to required
  bid_project_id?: string | null; // Add this optional property
}

// Knowledge Bank document representation
export interface KnowledgeBankDocument {
  id: string;
  user_id: string;
  bid_project_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  file_url: string;
  document_type: string;
  document_label?: string;
  is_main_document?: boolean;
  created_at: string;
  updated_at: string;
  name?: string; // Add name property for backward compatibility
}

// Add the User interface that was missing
export interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
}

// Add the missing types
export interface BidProject {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  status: "active" | "finalized" | "archived" | "removed"; // Add 'removed' status
  agency?: string;
  rfp_number?: string;
  deadline?: string;
  created_at: string;
  updated_at: string;
  archived_at?: string; // Add archived_at property
}

export interface SubscriptionLimits {
  projectsLimit: number;
  projectsUsed: number;
  uploadsLimit: number;
  uploadsUsed: number;
}

export interface AssignedUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
}

export interface BidNavigatorContextType {
  uploadedDocuments: UploadedDocument[];
  selectedRfpDocument: UploadedDocument | null;
  bidProjects: BidProject[];
  knowledgeBankDocuments: KnowledgeBankDocument[];
  selectedProjectId: string | null;
  isLoading: boolean;
  subscriptionLimits: SubscriptionLimits;
  isAuthorized: boolean;
  currentUser: User | null;
  userRole: string; 
  addDocument: (document: UploadedDocument) => void;
  removeDocument: (id: string) => void;
  updateDocument: (document: Partial<UploadedDocument> & { id: string }) => void;
  selectRfpDocument: (id: string | null) => void;
  selectProject: (id: string | null) => void;
  refreshProjects: () => Promise<void>;
  refreshKnowledgeBankDocuments: (projectId: string) => Promise<void>;
  checkProjectLimit: () => boolean;
  finalizeProject: (projectId: string) => Promise<boolean>;
  deleteProject: (projectId: string) => Promise<boolean>;
  refreshSubscriptionLimits: () => Promise<void>;
  updateUploadedDocuments: (docs: UploadedDocument[]) => void;
  setSelectedRfpDocument: (doc: UploadedDocument | null) => void;
  // Add these new functions
  archiveProject: (projectId: string) => Promise<boolean>;
  unarchiveProject: (projectId: string) => Promise<boolean>;
  removeProject: (projectId: string) => Promise<boolean>;
  restoreProject: (projectId: string) => Promise<boolean>;
}
