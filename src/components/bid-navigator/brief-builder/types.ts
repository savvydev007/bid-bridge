
export type DocumentType = 'proposal' | 'capability' | 'financial' | 'resume';
export type TemplateType = 'standard' | 'modern' | 'traditional' | 'minimalist';

export interface GeneratedDocument {
  name: string;
  createdAt: Date;
  type?: DocumentType;
}

export interface DocumentFeature {
  name: string;
}

export interface DocumentPreviewContent {
  description: string;
  features: DocumentFeature[];
  format: string;
}

export interface ProBriefBuilderContentProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeDocType: DocumentType;
  setActiveDocType: (docType: DocumentType) => void;
  documentTemplate: TemplateType;
  setDocumentTemplate: (template: TemplateType) => void;
  includeImages: boolean;
  setIncludeImages: (include: boolean) => void;
  includeTableOfContents: boolean;
  setIncludeTableOfContents: (include: boolean) => void;
  includeCoverPage: boolean;
  setIncludeCoverPage: (include: boolean) => void;
  isGenerating: boolean;
  onGenerate: () => void;
  generatedDocuments: GeneratedDocument[];
  onDownload: (document: GeneratedDocument) => void;
  onDeleteDocument: (documentName: string) => void;
  getDocumentDisplayName: (docType: DocumentType) => string;
}

export interface DocumentTypeSelectorProps {
  activeDocType: DocumentType;
  onSelect: (docType: DocumentType) => void;
}

export interface TemplateSelectorProps {
  documentTemplate: TemplateType;
  onTemplateChange: (value: TemplateType) => void;
}

export interface DocumentOptionsProps {
  includeImages: boolean;
  onIncludeImagesChange: (value: boolean) => void;
  includeTableOfContents: boolean;
  onIncludeTableOfContentsChange: (value: boolean) => void;
  includeCoverPage: boolean;
  onIncludeCoverPageChange: (value: boolean) => void;
}

export interface DocumentPreviewProps {
  activeDocType: DocumentType;
}

export interface DocumentsTabProps {
  documents: GeneratedDocument[];
  onDownload: (document: GeneratedDocument) => void;
  onDeleteDocument: (documentName: string) => void;
  onCreateFirst: () => void;
  getDocumentDisplayName: (docType: DocumentType) => string;
}

export interface CreateDocumentsTabProps {
  activeDocType: DocumentType;
  setActiveDocType: (docType: DocumentType) => void;
  documentTemplate: TemplateType;
  setDocumentTemplate: (template: TemplateType) => void;
  includeImages: boolean;
  setIncludeImages: (include: boolean) => void;
  includeTableOfContents: boolean;
  setIncludeTableOfContents: (include: boolean) => void;
  includeCoverPage: boolean;
  setIncludeCoverPage: (include: boolean) => void;
  isGenerating: boolean;
  onGenerate: () => void;
  getDocumentDisplayName: (docType: DocumentType) => string;
}

export interface TemplatePreview {
  id: string;
  name: string;
  description: string;
}

export interface BIDGuardianPreviewProps {
  documentType: string;
}
