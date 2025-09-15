
import React, { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';
import { toast } from 'sonner';

interface ImageUploaderProps {
  imageUrl: string | undefined;
  onImageChange: (url: string) => void;
  label: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  imageUrl,
  onImageChange,
  label
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isValidating, setIsValidating] = useState(false);
  
  const validateImage = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      // Check file size (250KB = 256000 bytes)
      if (file.size > 256000) {
        toast.error(`Image must be smaller than 250KB. Current size: ${Math.round(file.size / 1024)}KB`);
        resolve(false);
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image file');
        resolve(false);
        return;
      }
      
      // Check dimensions
      const img = new Image();
      img.onload = () => {
        if (img.width > 600 || img.height > 600) {
          toast.error(`Image dimensions must be 600x600 pixels or smaller. Current: ${img.width}x${img.height}`);
          resolve(false);
        } else {
          resolve(true);
        }
      };
      img.onerror = () => {
        toast.error('Invalid image file');
        resolve(false);
      };
      img.src = URL.createObjectURL(file);
    });
  };
  
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIsValidating(true);
      
      const isValid = await validateImage(file);
      setIsValidating(false);
      
      if (isValid) {
        const fileUrl = URL.createObjectURL(file);
        onImageChange(fileUrl);
        toast.success('Image uploaded successfully');
      } else {
        // Reset the input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };
  
  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleRemoveImage = () => {
    onImageChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        {imageUrl && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 text-red-500 hover:text-red-700 hover:bg-red-50 p-1"
            onClick={handleRemoveImage}
          >
            <X className="h-4 w-4 mr-1" />
            Remove
          </Button>
        )}
      </div>
      
      <div className="text-xs text-gray-500 mb-2">
        Maximum: 600x600 pixels, 250KB
      </div>
      
      {imageUrl ? (
        <div className="relative border rounded-md overflow-hidden aspect-video w-full max-h-64">
          <img
            src={imageUrl}
            alt={label}
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <div 
          className="border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50"
          onClick={handleButtonClick}
        >
          <Upload className="h-10 w-10 text-gray-400" />
          <p className="mt-2 text-sm text-gray-500">Click to upload {label.toLowerCase()}</p>
          <p className="text-xs text-gray-400">Max 600x600px, 250KB</p>
        </div>
      )}
      
      {isValidating && (
        <div className="text-sm text-blue-600">Validating image...</div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default ImageUploader;
