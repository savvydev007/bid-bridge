
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { FileText, FileCheck } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProBriefBuilderContent from './brief-builder/ProBriefBuilderContent';
import { DocumentType, GeneratedDocument, TemplateType } from './brief-builder/types';

const BriefBuilder: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeDocType, setActiveDocType] = useState<DocumentType>('proposal');
  const [documentTemplate, setDocumentTemplate] = useState<TemplateType>('standard');
  const [includeImages, setIncludeImages] = useState(true);
  const [includeTableOfContents, setIncludeTableOfContents] = useState(true);
  const [includeCoverPage, setIncludeCoverPage] = useState(true);
  const [generatedDocuments, setGeneratedDocuments] = useState<GeneratedDocument[]>([]);
  const [activeTab, setActiveTab] = useState('create');
  
  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate generation process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newDoc = {
      name: getDocumentName(activeDocType),
      createdAt: new Date(),
      type: activeDocType
    };
    
    setGeneratedDocuments(prev => {
      if (!prev.find(doc => doc.name === newDoc.name)) {
        return [...prev, newDoc];
      }
      return prev;
    });
    
    setIsGenerating(false);
    toast.success(`Your ${getDocumentDisplayName(activeDocType)} has been successfully generated! 🎉`, {
      description: "It's ready for download in your documents list."
    });
  };
  
  const getDocumentName = (docType: DocumentType): string => {
    switch (docType) {
      case 'proposal': return 'Tech_Proposal_v1.docx';
      case 'capability': return 'Capability_Statement.pdf';
      case 'financial': return 'Financial_Overview.xlsx';
      case 'resume': return 'Team_Resumes.docx';
      default: return 'Document.docx';
    }
  };

  const getDocumentDisplayName = (docType: DocumentType): string => {
    switch (docType) {
      case 'proposal': return 'Technical Proposal';
      case 'capability': return 'Capability Statement';
      case 'financial': return 'Financial Overview';
      case 'resume': return 'Team Resumes';
      default: return 'Document';
    }
  };
  
  const handleDownload = (document: GeneratedDocument) => {
    toast.success(`Downloading ${document.name}`, {
      description: "Your document is being prepared for download."
    });
  };

  const handleDeleteDocument = (documentName: string) => {
    setGeneratedDocuments(prev => prev.filter(doc => doc.name !== documentName));
    toast.success("Document deleted successfully");
  };

  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-2xl font-bold text-[#004aad]">ProBrief Builder</CardTitle>
        <CardDescription>
          Generate professional proposal documents and capability statements
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <ProBriefBuilderContent 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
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
          onGenerate={handleGenerate}
          generatedDocuments={generatedDocuments}
          onDownload={handleDownload}
          onDeleteDocument={handleDeleteDocument}
          getDocumentDisplayName={getDocumentDisplayName}
        />
      </CardContent>
    </Card>
  );
};

export default BriefBuilder;
