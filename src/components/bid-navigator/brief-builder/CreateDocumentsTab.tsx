
import React from 'react';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import DocumentTypeSelector from './DocumentTypeSelector';
import TemplateSelector from './TemplateSelector';
import DocumentOptions from './DocumentOptions';
import DocumentPreview from './DocumentPreview';
import { CreateDocumentsTabProps } from './types';

const CreateDocumentsTab: React.FC<CreateDocumentsTabProps> = ({
  activeDocType,
  setActiveDocType,
  documentTemplate,
  setDocumentTemplate,
  includeImages,
  setIncludeImages,
  includeTableOfContents,
  setIncludeTableOfContents,
  includeCoverPage,
  setIncludeCoverPage,
  isGenerating,
  onGenerate,
  getDocumentDisplayName
}) => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-5">
          <DocumentTypeSelector 
            activeDocType={activeDocType} 
            onSelect={setActiveDocType}
          />
          
          <TemplateSelector 
            documentTemplate={documentTemplate} 
            onTemplateChange={setDocumentTemplate} 
          />
          
          <DocumentOptions 
            includeImages={includeImages} 
            onIncludeImagesChange={setIncludeImages}
            includeTableOfContents={includeTableOfContents}
            onIncludeTableOfContentsChange={setIncludeTableOfContents}
            includeCoverPage={includeCoverPage}
            onIncludeCoverPageChange={setIncludeCoverPage}
          />
        </div>
        
        <DocumentPreview activeDocType={activeDocType} />
      </div>
      
      <Button 
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center justify-center gap-2 py-6 text-base rounded-md transition-all duration-300 hover:shadow-md"
      >
        {isGenerating ? (
          <><RefreshCw className="h-5 w-5 animate-spin" /> Generating Document...</>
        ) : (
          <>Generate {getDocumentDisplayName(activeDocType)}</>
        )}
      </Button>
    </div>
  );
};

export default CreateDocumentsTab;
