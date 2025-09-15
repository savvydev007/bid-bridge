
import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import { supabase } from '@/integrations/supabase/client';
import { Loader2, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface MainSolicitationLoaderProps {
  selectedProjectId: string | null;
  onDocumentLoaded: (document: KnowledgeBankDocument) => void;
  mainDocument: KnowledgeBankDocument | null;
}

const MainSolicitationLoader: React.FC<MainSolicitationLoaderProps> = ({
  selectedProjectId,
  onDocumentLoaded,
  mainDocument
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [availableMainDocuments, setAvailableMainDocuments] = useState<KnowledgeBankDocument[]>([]);
  const [documentHasValidUrl, setDocumentHasValidUrl] = useState<boolean>(true);

  // Load available main documents for the current project
  useEffect(() => {
    const loadAvailableDocuments = async () => {
      if (!selectedProjectId) return;
      
      try {
        setIsLoading(true);
        
        // Fetch all documents for this project
        const { data, error } = await supabase
          .from('knowledge_bank_documents')
          .select('*')
          .eq('bid_project_id', selectedProjectId)
          .order('created_at', { ascending: false });
        
        if (error) {
          console.error('Error loading documents:', error);
          toast.error('Failed to load project documents', {
            description: error.message
          });
          return;
        }
        
        if (data && data.length > 0) {
          // console.log(`Found ${data.length} documents for project ${selectedProjectId}`);
          
          // Find main documents first
          const mainDocs = data.filter(doc => doc.is_main_document === true);
          
          if (mainDocs.length > 0) {
            setAvailableMainDocuments(mainDocs as KnowledgeBankDocument[]);
            
            // Auto-load first main document if none is currently loaded
            if (!mainDocument) {
              // console.log('Auto-loading main document:', mainDocs[0].file_name);
              const docToLoad = mainDocs[0] as KnowledgeBankDocument;
              
              // Check if document has a valid file URL
              if (!docToLoad.file_url || docToLoad.file_url.length < 10) {
                setDocumentHasValidUrl(false);
                toast.warning('Document may have an invalid file URL', {
                  description: 'The document may not be properly accessible'
                });
              } else {
                setDocumentHasValidUrl(true);
              }
              
              onDocumentLoaded(docToLoad);
            }
          } else {
            // If no main documents, look for documents with RFP type
            const rfpDocs = data.filter(doc => 
              doc.document_type === 'RFP' || 
              doc.document_type === 'RFQ' || 
              doc.document_type === 'SOW'
            );
            
            if (rfpDocs.length > 0) {
              setAvailableMainDocuments(rfpDocs as KnowledgeBankDocument[]);
              
              // Mark the first RFP as main document
              try {
                const { error: updateError } = await supabase
                  .from('knowledge_bank_documents')
                  .update({ 
                    is_main_document: true,
                    document_label: 'main_solicitation'
                  })
                  .eq('id', rfpDocs[0].id);
                
                if (updateError) {
                  console.error('Error updating document as main:', updateError);
                }
                
                if (!mainDocument) {
                  // Auto-load the first RFP document
                  const docToLoad = {
                    ...rfpDocs[0],
                    is_main_document: true,
                    document_label: 'main_solicitation'
                  } as KnowledgeBankDocument;
                  
                  // Check if document has a valid file URL
                  if (!docToLoad.file_url || docToLoad.file_url.length < 10) {
                    setDocumentHasValidUrl(false);
                    toast.warning('Document may have an invalid file URL', {
                      description: 'The document may not be properly accessible'
                    });
                  } else {
                    setDocumentHasValidUrl(true);
                  }
                  
                  onDocumentLoaded(docToLoad);
                }
              } catch (updateErr) {
                console.error('Error during document update:', updateErr);
              }
            } else {
              // If no RFP documents, just show all documents
              setAvailableMainDocuments(data as KnowledgeBankDocument[]);
              
              if (data.length > 0 && !mainDocument) {
                // Auto-select the first document if no main document is selected
                const docToLoad = data[0] as KnowledgeBankDocument;
                
                // Check if document has a valid file URL
                if (!docToLoad.file_url || docToLoad.file_url.length < 10) {
                  setDocumentHasValidUrl(false);
                  toast.warning('Document may have an invalid file URL', {
                    description: 'The document may not be properly accessible'
                  });
                } else {
                  setDocumentHasValidUrl(true);
                }
                
                onDocumentLoaded(docToLoad);
              }
            }
          }
        }
      } catch (error) {
        console.error('Error fetching main documents:', error);
        toast.error('Failed to load project documents');
      } finally {
        setIsLoading(false);
      }
    };
    
    loadAvailableDocuments();
  }, [selectedProjectId, mainDocument, onDocumentLoaded]);

  // Check for valid URL when main document changes
  useEffect(() => {
    if (mainDocument) {
      const hasValidUrl = !!(mainDocument.file_url && mainDocument.file_url.length >= 10);
      setDocumentHasValidUrl(hasValidUrl);
      
      if (!hasValidUrl) {
        toast.warning('Document has an invalid file URL', {
          description: 'The document may not be properly accessible'
        });
      }
    }
  }, [mainDocument]);

  const handleLoadMainDocument = async () => {
    if (!selectedProjectId) {
      toast.error('No project selected', {
        description: 'Please select a project first'
      });
      return;
    }
    
    setIsLoading(true);
    toast.info('Loading main solicitation document...');
    
    try {
      // First try to find a main document that's already marked as main
      const { data, error } = await supabase
        .from('knowledge_bank_documents')
        .select('*')
        .eq('bid_project_id', selectedProjectId)
        .eq('is_main_document', true)
        .order('created_at', { ascending: false })
        .limit(1);
        
      if (error) {
        throw error;
      }
      
      // If we found a main document, use it
      if (data && data.length > 0) {
        const mainDocData = data[0] as KnowledgeBankDocument;
        
        // Check if document has a valid URL
        if (!mainDocData.file_url || mainDocData.file_url.length < 10) {
          setDocumentHasValidUrl(false);
          toast.warning('Document has an invalid file URL', {
            description: 'The document may not be properly accessible'
          });
        } else {
          setDocumentHasValidUrl(true);
        }
        
        onDocumentLoaded(mainDocData);
        toast.success('Main solicitation document loaded');
        setIsLoading(false);
        return;
      }
      
      // If no document is marked as main, look for RFP/RFQ documents
      const { data: rfpData, error: rfpError } = await supabase
        .from('knowledge_bank_documents')
        .select('*')
        .eq('bid_project_id', selectedProjectId)
        .in('document_type', ['RFP', 'RFQ', 'SOW'])
        .order('created_at', { ascending: false })
        .limit(1);
      
      if (rfpError) {
        throw rfpError;
      }
      
      // If we found an RFP/RFQ document, use it and mark it as main
      if (rfpData && rfpData.length > 0) {
        const rfpDoc = rfpData[0] as KnowledgeBankDocument;
        
        // Update the document to mark it as main
        const { error: updateError } = await supabase
          .from('knowledge_bank_documents')
          .update({ 
            is_main_document: true,
            document_label: 'main_solicitation'
          })
          .eq('id', rfpDoc.id);
          
        if (updateError) {
          console.error('Error updating document as main:', updateError);
        }
        
        // Check if document has a valid URL
        if (!rfpDoc.file_url || rfpDoc.file_url.length < 10) {
          setDocumentHasValidUrl(false);
          toast.warning('Document has an invalid file URL', {
            description: 'The document may not be properly accessible'
          });
        } else {
          setDocumentHasValidUrl(true);
        }
        
        // Return the document with the updated field
        onDocumentLoaded({
          ...rfpDoc,
          is_main_document: true,
          document_label: 'main_solicitation'
        });
        
        toast.success('RFP document loaded and marked as main');
        setIsLoading(false);
        return;
      }
      
      // If no RFP/RFQ, just use the first document of any type
      const { data: anyDoc, error: anyDocError } = await supabase
        .from('knowledge_bank_documents')
        .select('*')
        .eq('bid_project_id', selectedProjectId)
        .order('created_at', { ascending: false })
        .limit(1);
      
      if (anyDocError) {
        throw anyDocError;
      }
      
      if (anyDoc && anyDoc.length > 0) {
        const firstDoc = anyDoc[0] as KnowledgeBankDocument;
        
        // Update the document to mark it as main
        const { error: updateError } = await supabase
          .from('knowledge_bank_documents')
          .update({ 
            is_main_document: true,
            document_label: 'main_solicitation'
          })
          .eq('id', firstDoc.id);
          
        if (updateError) {
          console.error('Error updating document as main:', updateError);
        }
        
        // Check if document has a valid URL
        if (!firstDoc.file_url || firstDoc.file_url.length < 10) {
          setDocumentHasValidUrl(false);
          toast.warning('Document has an invalid file URL', {
            description: 'The document may not be properly accessible'
          });
        } else {
          setDocumentHasValidUrl(true);
        }
        
        // Return the document with the updated field
        onDocumentLoaded({
          ...firstDoc,
          is_main_document: true,
          document_label: 'main_solicitation'
        });
        
        toast.success('Document loaded and marked as main');
        setIsLoading(false);
        return;
      }
      
      // If we get here, no documents were found
      toast.error('No documents found', {
        description: 'Please upload at least one document to the knowledge bank'
      });
      
    } catch (error) {
      console.error('Error loading main document:', error);
      toast.error('Failed to load main document', {
        description: error instanceof Error ? error.message : 'An unknown error occurred'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="border-blue-100 bg-blue-50/50 mb-4">
      <CardContent className="p-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-medium text-[#004aad]">Main Solicitation Document</h3>
            <p className="text-sm text-gray-600">
              {mainDocument ? 'Current main document loaded' : 'Load the main solicitation document from your project for analysis'}
            </p>
            
            {mainDocument && !documentHasValidUrl && (
              <div className="mt-2 text-xs flex items-center text-amber-600">
                <AlertCircle className="h-3 w-3 mr-1" />
                Warning: Document may not have a valid file URL for analysis
              </div>
            )}
          </div>
          
          <div className="flex gap-4 items-center w-full lg:w-auto">
            {mainDocument ? (
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-md border border-green-200 overflow-hidden text-ellipsis max-w-full lg:max-w-[200px]">
                <FileText className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span className="text-sm font-medium truncate">
                  {mainDocument.file_name}
                </span>
                <CheckCircle className="h-4 w-4 text-green-500 ml-1 flex-shrink-0" />
              </div>
            ) : (
              <div className="text-sm text-gray-500 bg-white px-3 py-2 rounded-md border border-gray-200">
                No document loaded
              </div>
            )}
            
            <Button
              onClick={handleLoadMainDocument}
              disabled={isLoading}
              className="bg-[#007bff] hover:bg-[#0056b3] whitespace-nowrap"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  {mainDocument ? 'Reload' : 'Load'} Main Document
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MainSolicitationLoader;
