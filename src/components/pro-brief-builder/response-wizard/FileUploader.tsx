
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, X, FileIcon } from 'lucide-react';
import { toast } from 'sonner';

interface FileUploaderProps {
  projectId: string;
  questionId: string;
  value: string[];
  onChange: (files: string[]) => void;
  acceptedFileTypes?: string[];
  multiple?: boolean;
  readOnly?: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  projectId,
  questionId,
  value = [],
  onChange,
  acceptedFileTypes = ['.pdf', '.doc', '.docx', '.txt'],
  multiple = true,
  readOnly = false
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = async (files: FileList) => {
    if (files.length === 0 || readOnly) return;

    setUploading(true);
    const newFileUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Validate file type
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
        if (!acceptedFileTypes.includes(fileExtension)) {
          toast.error(`File type ${fileExtension} not supported`);
          continue;
        }

        // Simulate file upload - replace with actual upload logic
        const mockUrl = `uploads/${projectId}/${questionId}/${file.name}`;
        newFileUrls.push(mockUrl);
        
        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      if (multiple) {
        onChange([...value, ...newFileUrls]);
      } else {
        onChange(newFileUrls.slice(0, 1));
      }

      toast.success(`${newFileUrls.length} file(s) uploaded successfully`);
    } catch (error) {
      toast.error('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (!readOnly) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!readOnly) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const removeFile = (indexToRemove: number) => {
    if (readOnly) return;
    onChange(value.filter((_, index) => index !== indexToRemove));
  };

  const getFileName = (url: string) => {
    return url.split('/').pop() || url;
  };

  return (
    <div className="space-y-4">
      {/* Upload Zone */}
      {!readOnly && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            isDragging
              ? 'border-[#004aad] bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-2">
            Drag and drop files here, or click to select
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Supported formats: {acceptedFileTypes.join(', ')}
          </p>
          
          <Button
            type="button"
            variant="outline"
            disabled={uploading}
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.multiple = multiple;
              input.accept = acceptedFileTypes.join(',');
              input.onchange = (e) => {
                const target = e.target as HTMLInputElement;
                if (target.files) {
                  handleFileSelect(target.files);
                }
              };
              input.click();
            }}
            className="border-[#004aad] text-[#004aad] hover:bg-[#004aad] hover:text-white"
          >
            {uploading ? 'Uploading...' : 'Select Files'}
          </Button>
        </div>
      )}

      {/* Uploaded Files List */}
      {value.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">
            {readOnly ? 'Attached Files:' : 'Uploaded Files:'}
          </h4>
          {value.map((fileUrl, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-md border ${
                readOnly ? 'bg-gray-50 border-gray-200' : 'bg-gray-50 border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileIcon className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-700">{getFileName(fileUrl)}</span>
              </div>
              
              {!readOnly && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  className="h-8 w-8 p-0 text-gray-500 hover:text-red-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUploader;
