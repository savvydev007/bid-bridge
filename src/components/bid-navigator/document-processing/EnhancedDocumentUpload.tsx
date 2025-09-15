
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Upload, FileText, AlertCircle, LoaderCircle } from 'lucide-react';
import { useDocumentProcessing } from '@/hooks/use-document-processing';
import DocumentProcessingStatus from './DocumentProcessingStatus';
import { formatFileSize } from '@/lib/utils';

interface EnhancedDocumentUploadProps {
  onProcessingComplete?: (result: any) => void;
}

const EnhancedDocumentUpload: React.FC<EnhancedDocumentUploadProps> = ({
  onProcessingComplete
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const {
    processingState,
    isUploading,
    processDocument,
    resetProcessing,
    result
  } = useDocumentProcessing();
  
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };
  
  const openFileSelector = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleProcessFile = async () => {
    if (!file) {
      setError('Please select a file to process');
      return;
    }
    
    setError(null);
    const success = await processDocument(file);
    
    if (success && result && onProcessingComplete) {
      onProcessingComplete(result);
    }
  };
  
  const handleReset = () => {
    setFile(null);
    setError(null);
    resetProcessing();
  };
  
  const isProcessing = processingState.status !== 'idle' && processingState.status !== 'completed' && processingState.status !== 'error';
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Enhanced Document Upload & Processing</CardTitle>
        <CardDescription>
          Upload your document to process with Claude AI and GPT-4o for comprehensive analysis
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        {processingState.status !== 'idle' && (
          <DocumentProcessingStatus 
            status={processingState} 
            fileName={file?.name || processingState.fileName}
          />
        )}
        
        {processingState.status === 'idle' && !file && (
          <div 
            onClick={openFileSelector}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex flex-col items-center">
              <Upload className="h-10 w-10 text-gray-400 mb-3" />
              <h4 className="text-lg font-medium mb-1">Select a document</h4>
              <p className="text-sm text-gray-500 mb-4">
                PDF, Word, or Text files (max 50MB)
              </p>
              <Button 
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  openFileSelector();
                }}
              >
                Select File
              </Button>
            </div>
          </div>
        )}
        
        {processingState.status === 'idle' && file && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <FileText className="h-8 w-8 text-[#007bff] mr-3" />
                  <div>
                    <h4 className="font-medium">{file.name}</h4>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleReset}
                  >
                    Change
                  </Button>
                  <Button 
                    size="sm"
                    onClick={handleProcessFile}
                    disabled={isUploading || isProcessing}
                  >
                    Process
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        {(processingState.status === 'completed' || processingState.status === 'error') && (
          <div className="mt-4 flex justify-end">
            <Button onClick={handleReset} variant="outline">
              Reset
            </Button>
          </div>
        )}
        
        <input
          type="file"
          id="file-upload"
          ref={fileInputRef}
          className="hidden"
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileChange}
          disabled={isUploading || isProcessing}
        />
      </CardContent>
    </Card>
  );
};

export default EnhancedDocumentUpload;
