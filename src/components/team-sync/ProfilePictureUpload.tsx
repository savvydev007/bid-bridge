
import React, { useState } from 'react';
import { Upload, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useFileUpload, formatFileSize } from '@/hooks/use-file-upload';
import { toast } from 'sonner';

interface ProfilePictureUploadProps {
  initialUrl: string | null;
  onUrlChange: (url: string) => void;
}

const ProfilePictureUpload: React.FC<ProfilePictureUploadProps> = ({ 
  initialUrl,
  onUrlChange 
}) => {
  const [profilePictureUrl, setProfilePictureUrl] = useState<string | null>(initialUrl);
  const { uploadFile, isUploading } = useFileUpload();

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      toast.error('Invalid file type', {
        description: 'Please upload JPG or PNG image only'
      });
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
      toast.error('File too large', {
        description: 'Maximum file size is 5MB'
      });
      return;
    }

    try {
      const result = await uploadFile(file);
      if (result) {
        setProfilePictureUrl(result.url);
        onUrlChange(result.url);
        toast.success('Profile picture uploaded successfully');
      }
    } catch (error) {
      console.error('Error uploading profile picture:', error);
      toast.error('Failed to upload profile picture');
    }
  };

  return (
    <div className="flex items-center mb-6">
      <Avatar className="h-24 w-24 mr-6">
        <AvatarImage src={profilePictureUrl || ""} alt="Profile" />
        <AvatarFallback className="bg-[#004aad]/10 text-[#004aad] text-lg">
          <User size={32} />
        </AvatarFallback>
      </Avatar>
      
      <div>
        <h3 className="text-lg font-medium mb-2">Profile Picture</h3>
        <p className="text-muted-foreground mb-3">Upload a profile picture (PNG, JPG only, max 5MB)</p>
        <div className="flex items-center">
          <label htmlFor="profile-upload">
            <Button
              variant="outline"
              className="cursor-pointer"
              disabled={isUploading}
              asChild
            >
              <div>
                <Upload className="mr-2 h-4 w-4" />
                {isUploading ? 'Uploading...' : 'Upload Image'}
              </div>
            </Button>
            <input
              id="profile-upload"
              type="file"
              className="hidden"
              accept=".png,.jpg,.jpeg"
              onChange={handleImageUpload}
              disabled={isUploading}
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default ProfilePictureUpload;
