
import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FileText, Upload, AlertCircle, Loader2, Trash2 } from 'lucide-react';
import { formatFileSize } from '@/lib/utils';
import { SmartMatchDocument } from '@/hooks/smart-match';

interface UploadStepProps {
  documentData: SmartMatchDocument | null;
  isLoadingDoc: boolean;
  handleUpload: (file: File) => Promise<void>;
  isUploading: boolean;
  uploadError?: string | null;
  onDeleteDocument?: () => void;
}

const UploadStep: React.FC<UploadStepProps> = ({
  documentData,
  isLoadingDoc,
  handleUpload,
  isUploading,
  uploadError,
  onDeleteDocument
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleUpload(e.target.files[0]);
      e.target.value = '';
    }
  };

  const openFilePicker = () => {
    if (fileInputRef.current && !isUploading) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3">Upload RFP/Solicitation Document</h3>
      
      {uploadError && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{uploadError}</AlertDescription>
        </Alert>
      )}
      
      {isLoadingDoc ? (
        <div className="border border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 flex flex-col items-center justify-center">
          <Loader2 className="h-8 w-8 text-[#007bff] animate-spin mb-3" />
          <p>Loading document data...</p>
        </div>
      ) : documentData ? (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-[#007bff] mr-3" />
                <div>
                  <h4 className="font-medium">{documentData.file_name || documentData.fileName}</h4>
                  <p className="text-sm text-gray-500">
                    {formatFileSize(documentData.file_size || documentData.fileSize)} • Uploaded{' '}
                    {new Date(documentData.uploaded_at || documentData.uploadedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={openFilePicker}
                  disabled={isUploading}
                >
                  Replace
                </Button>
                {onDeleteDocument && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={onDeleteDocument}
                    disabled={isUploading}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div
          onClick={openFilePicker}
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <div className="flex flex-col items-center">
            <Upload className="h-10 w-10 text-gray-400 mb-3" />
            <h4 className="text-lg font-medium mb-1">Select a document</h4>
            <p className="text-sm text-gray-500 mb-4">
              PDF, Word, or Text files (max 10MB)
            </p>
            <Button 
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                openFilePicker();
              }}
              disabled={isUploading}
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : 'Select File'}
            </Button>
          </div>
        </div>
      )}
      
      <input
        type="file"
        id="file-upload"
        ref={fileInputRef}
        className="hidden"
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        disabled={isUploading}
      />
    </div>
  );
};

export default UploadStep;
