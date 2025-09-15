
import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFileUpload, PROFILE_PICTURE_MAX_SIZE, formatFileSize } from '@/hooks/use-file-upload';

type ProfilePictureUploaderProps = {
  userId?: string;
  initialUrl?: string | null;
  onUrlChange: (url: string) => void;
};

const ProfilePictureUploader = ({ 
  userId, 
  initialUrl = null,
  onUrlChange 
}: ProfilePictureUploaderProps) => {
  const [profilePictureUrl, setProfilePictureUrl] = useState<string | null>(initialUrl);
  const { uploadFile, isUploading } = useFileUpload();
  const { toast } = useToast();

  const validateImageDimensions = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      
      img.onload = () => {
        URL.revokeObjectURL(url);
        const isValid = img.width <= 1500 && img.height <= 1500;
        resolve(isValid);
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(false);
      };
      
      img.src = url;
    });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    console.log('=== Profile Picture Upload Debug ===');
    console.log('File selected:', file?.name);
    console.log('UserId available:', !!userId);
    console.log('UserId value:', userId);
    
    if (!file) {
      console.log('No file selected, returning');
      return;
    }

    if (!userId) {
      console.error('No userId provided - user may not be authenticated');
      toast({
        title: "Authentication Error",
        description: "Please ensure you are logged in and try again.",
        variant: "destructive"
      });
      return;
    }

    try {
      // Validate file type
      const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg'];
      if (!allowedTypes.includes(file.type)) {
        console.log('Invalid file type:', file.type);
        toast({
          title: "Invalid file type",
          description: "Please upload a PNG, JPG, or JPEG image.",
          variant: "destructive"
        });
        return;
      }

      // Check file size and show specific toast message if it exceeds 3MB
      if (file.size > PROFILE_PICTURE_MAX_SIZE) {
        console.log('File too large:', file.size, 'bytes, max allowed:', PROFILE_PICTURE_MAX_SIZE);
        const fileSizeInMB = (file.size / (1024 * 1024)).toFixed(2);
        const maxSizeInMB = (PROFILE_PICTURE_MAX_SIZE / (1024 * 1024)).toFixed(0);
        toast({
          title: "Image too large",
          description: `Your image is ${fileSizeInMB}MB but must be ${maxSizeInMB}MB or smaller. Please resize your image and try again.`,
          variant: "destructive"
        });
        return;
      }

      // Validate image dimensions
      const dimensionsValid = await validateImageDimensions(file);
      if (!dimensionsValid) {
        console.log('Image dimensions too large');
        toast({
          title: "Image dimensions too large",
          description: "Your image must be 1500x1500 pixels or smaller. Please resize your image and try again.",
          variant: "destructive"
        });
        return;
      }
      
      console.log('Starting file upload...');
      console.log('File details:', {
        name: file.name,
        type: file.type,
        size: file.size,
        maxSize: PROFILE_PICTURE_MAX_SIZE
      });
      
      // Show uploading toast
      toast({
        title: "Uploading image...",
        description: "Please wait while we upload your profile picture.",
      });
      
      // Upload file to Supabase storage
      const result = await uploadFile(file, 'profile-pictures', 'avatars', PROFILE_PICTURE_MAX_SIZE);
      
      console.log('Upload result:', result);
      
      if (result) {
        console.log('Upload successful, updating UI');
        setProfilePictureUrl(result.url);
        onUrlChange(result.url);
        
        toast({
          title: "Profile picture uploaded successfully",
          description: `Your new profile picture has been saved.`,
        });
      } else {
        console.error('Upload failed - no result returned');
        toast({
          title: "Upload failed",
          description: "Something went wrong while uploading your image. Please try again.",
          variant: "destructive"
        });
      }
    } catch (error: any) {
      console.error("Error uploading image:", error);
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      
      // Show specific error message based on the error type
      let errorMessage = "An unexpected error occurred during upload.";
      if (error.message.includes("size")) {
        errorMessage = "Your image is too large. Please choose a smaller file.";
      } else if (error.message.includes("type")) {
        errorMessage = "Invalid file type. Please upload a PNG, JPG, or JPEG image.";
      } else if (error.message.includes("network")) {
        errorMessage = "Network error. Please check your connection and try again.";
      }
      
      toast({
        title: "Upload failed",
        description: errorMessage,
        variant: "destructive"
      });
    }

    // Reset the input
    e.target.value = '';
  };

  const handleButtonClick = () => {
    console.log('Upload button clicked');
    console.log('UserId check:', !!userId);
    
    if (!userId) {
      toast({
        title: "Authentication Error",
        description: "Please ensure you are logged in and try again.",
        variant: "destructive"
      });
      return;
    }

    const fileInput = document.getElementById('picture-upload') as HTMLInputElement;
    if (fileInput) {
      console.log('Triggering file input click');
      fileInput.click();
    } else {
      console.error('File input element not found');
    }
  };

  return (
    <div className="flex items-center mb-8">
      <Avatar className="h-24 w-24 mr-6">
        <AvatarImage src={profilePictureUrl || ""} alt="Profile" />
        <AvatarFallback className="bg-primary/10 text-primary text-lg">
          <User size={32} />
        </AvatarFallback>
      </Avatar>
      
      <div>
        <h3 className="text-lg font-medium mb-2">Profile Picture</h3>
        <p className="text-muted-foreground mb-1">Upload a profile picture (PNG, JPG, or JPEG)</p>
        <p className="text-muted-foreground text-xs mb-1">Maximum size: {formatFileSize(PROFILE_PICTURE_MAX_SIZE)}</p>
        <p className="text-muted-foreground text-xs mb-3">Maximum dimensions: 1500x1500 pixels</p>
        <div className="flex items-center">
          <Button
            variant="outline"
            disabled={isUploading || !userId}
            onClick={handleButtonClick}
            className="cursor-pointer"
          >
            <Upload className="mr-2 h-4 w-4" />
            {isUploading ? 'Uploading...' : 'Upload Image'}
          </Button>
          <input
            id="picture-upload"
            type="file"
            className="hidden"
            accept=".png,.jpg,.jpeg,image/png,image/jpeg,image/jpg"
            onChange={handleImageUpload}
            disabled={isUploading}
          />
        </div>
        {!userId && (
          <p className="text-sm text-red-500 mt-2">
            Authentication required to upload images
          </p>
        )}
      </div>
    </div>
  );
};

export default ProfilePictureUploader;
