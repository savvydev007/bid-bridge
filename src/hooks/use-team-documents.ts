
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export const useTeamDocuments = (teamMemberId: string | null) => {
  const { toast } = useToast();
  const [documents, setDocuments] = useState<any[]>([]);
  const [documentName, setDocumentName] = useState<string>('');
  const [documentType, setDocumentType] = useState<string>('resume');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  const addDocument = {
    mutateAsync: async (file: File) => {
      try {
        setIsLoading(true);
        // Mock upload delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Create a mock document
        const newDoc = {
          id: `doc-${Date.now()}`,
          name: documentName || file.name,
          type: documentType,
          fileUrl: URL.createObjectURL(file),
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          uploadedAt: new Date().toISOString()
        };
        
        setDocuments(prev => [...prev, newDoc]);
        toast({
          title: "Document uploaded",
          description: "The document was successfully uploaded."
        });
        
        return newDoc;
      } finally {
        setIsLoading(false);
        setDocumentName('');
      }
    },
    isPending: false
  };
  
  const updateDocumentName = {
    mutate: ({ id, name }: { id: string, name: string }) => {
      setDocuments(prev => 
        prev.map(doc => doc.id === id ? { ...doc, name } : doc)
      );
      toast({
        title: "Document updated",
        description: "Document name has been updated."
      });
    }
  };
  
  const deleteDocument = {
    mutate: (id: string) => {
      setDocuments(prev => prev.filter(doc => doc.id !== id));
      toast({
        title: "Document deleted",
        description: "The document has been removed."
      });
    }
  };
  
  return {
    documents,
    isLoading,
    documentName,
    setDocumentName,
    documentType,
    setDocumentType,
    addDocument,
    updateDocumentName,
    deleteDocument
  };
};
