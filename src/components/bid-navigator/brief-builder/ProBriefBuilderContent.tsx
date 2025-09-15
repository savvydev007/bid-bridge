
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, FileCheck } from 'lucide-react';
import CreateDocumentsTab from './CreateDocumentsTab';
import DocumentsTab from './DocumentsTab';
import { ProBriefBuilderContentProps } from './types';

const ProBriefBuilderContent: React.FC<ProBriefBuilderContentProps> = ({
  activeTab,
  setActiveTab,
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
  generatedDocuments,
  onDownload,
  onDeleteDocument,
  getDocumentDisplayName
}) => {
  const switchToCreateTab = () => {
    setActiveTab('create');
  };

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full animate-fadeIn">
      <TabsList className="w-full mb-6 grid grid-cols-2">
        <TabsTrigger value="create" className="flex items-center justify-center gap-2 text-base py-3 rounded-md transition-all duration-300">
          <FileText className="w-5 h-5" />
          Create Documents
        </TabsTrigger>
        <TabsTrigger value="documents" className="flex items-center justify-center gap-2 text-base py-3 rounded-md transition-all duration-300">
          <FileCheck className="w-5 h-5" />
          My Documents ({generatedDocuments.length})
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="create" className="animate-fadeIn">
        <CreateDocumentsTab
          activeDocType={activeDocType}
          setActiveDocType={setActiveDocType}
          documentTemplate={documentTemplate}
          setDocumentTemplate={setDocumentTemplate}
          includeImages={includeImages}
          setIncludeImages={setIncludeImages}
          includeTableOfContents={includeTableOfContents}
          setIncludeTableOfContents={setIncludeTableOfContents}
          includeCoverPage={includeCoverPage}
          setIncludeCoverPage={setIncludeCoverPage}
          isGenerating={isGenerating}
          onGenerate={onGenerate}
          getDocumentDisplayName={getDocumentDisplayName}
        />
      </TabsContent>
      
      <TabsContent value="documents" className="animate-fadeIn">
        <DocumentsTab
          documents={generatedDocuments}
          onDownload={onDownload}
          onDeleteDocument={onDeleteDocument}
          onCreateFirst={switchToCreateTab}
          getDocumentDisplayName={getDocumentDisplayName}
        />
      </TabsContent>
    </Tabs>
  );
};

export default ProBriefBuilderContent;
