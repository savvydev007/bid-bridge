
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { uploadDocumentToSupabase } from '@/utils/document-storage';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface DocumentUploadProps {
  onAnalysisComplete: (data: any, document: any) => void;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({ onAnalysisComplete }) => {
  const { selectedProjectId, addDocument } = useBidNavigator();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    const file = files[0];
    
    // Validate file
    if (file.size > 20 * 1024 * 1024) {
      toast.error('File too large', { description: 'The maximum file size is 20MB' });
      return;
    }
    
    setIsUploading(true);
    setUploadProgress(10);
    
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Authentication required', { description: 'Please login to upload documents' });
        setIsUploading(false);
        return;
      }
      
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          const newProgress = prev + Math.floor(Math.random() * 10) + 5;
          return newProgress >= 90 ? 90 : newProgress;
        });
      }, 500);
      
      // Upload document to Supabase storage
      const result = await uploadDocumentToSupabase(
        file,
        user.id,
        selectedProjectId || undefined,
        true // Mark as main document if this is the first upload
      );
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      if (!result.success || !result.document) {
        toast.error('Upload failed', { description: result.error || 'An unknown error occurred' });
        setIsUploading(false);
        return;
      }
      
      // Add document to context
      addDocument(result.document);
      
      // Trigger analysis with mock data for now
      const mockAnalysisData = {
        title: "Document Analysis",
        sections: [
          { id: 1, name: "Executive Summary", content: "Extracted from " + file.name },
          { id: 2, name: "Requirements", content: "Requirements from the document" }
        ]
      };
      
      onAnalysisComplete(mockAnalysisData, result.document);
      
      toast.success('Document uploaded successfully!');
    } catch (error: any) {
      console.error('Error uploading document:', error);
      toast.error('Upload failed', { description: error.message || 'An unknown error occurred' });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <Card className="w-full">
      <CardContent className="flex flex-col items-center justify-center p-8 space-y-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Upload Documents</h2>
          <p className="text-gray-500 mb-6">
            Upload your RFP, RFI, or solicitation documents to begin the analysis process
          </p>
        </div>
        
        {!selectedProjectId ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-800 mb-4 w-full">
            Please select a project first before uploading documents.
          </div>
        ) : (
          <div className="w-full max-w-md">
            <div 
              className={`border-2 ${isUploading ? 'border-blue-300' : 'border-dashed border-gray-300'} rounded-lg p-8 text-center hover:border-blue-400 transition-colors`}
            >
              {isUploading ? (
                <div className="flex flex-col items-center justify-center">
                  <Loader2 className="h-12 w-12 text-blue-500 mb-4 animate-spin" />
                  <p className="text-blue-600 font-medium">Uploading document...</p>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 my-4">
                    <div 
                      className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500">{uploadProgress}% complete</p>
                </div>
              ) : (
                <>
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-sm text-gray-500 mb-2">
                    Drag and drop your files here, or click to browse
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    id="file-upload"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    accept=".pdf,.docx,.doc,.txt"
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outline" className="mt-2">
                      Browse Files
                    </Button>
                  </label>
                </>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Supported formats: PDF, DOCX, DOC, TXT (Max: 20MB)
            </p>
          </div>
        )}

        {isUploading && (
          <div className="w-full max-w-md mt-4">
            <div className="flex items-center p-4 bg-blue-50 border border-blue-100 rounded-md">
              <FileText className="h-5 w-5 text-blue-500 mr-2" />
              <p className="text-sm text-blue-700">
                Your document is being processed. This may take a moment depending on the file size.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DocumentUpload;
