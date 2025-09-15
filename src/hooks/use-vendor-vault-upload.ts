
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import { v4 as uuidv4 } from 'uuid';

export interface VendorVaultUploadResult {
  success: boolean;
  document?: any;
  error?: string;
}

export const useVendorVaultUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const uploadDocument = async (documentData: {
    file: File;
    name: string;
    type: string;
    description?: string;
  }): Promise<VendorVaultUploadResult> => {
    setIsUploading(true);
    // console.log('Starting vendor vault upload:', documentData.name);

    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        console.error('Authentication error:', userError);
        throw new Error('You must be logged in to upload documents');
      }

      // console.log('User authenticated:', user.id);

      // Generate unique file path
      const fileExt = documentData.file.name.split('.').pop() || '';
      const uniqueFileName = `${uuidv4()}.${fileExt}`;
      const filePath = `${user.id}/${uniqueFileName}`;

      // console.log('Uploading file to storage:', filePath);

      // Upload file to Supabase storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('vendor_vault')
        .upload(filePath, documentData.file, {
          cacheControl: '3600',
          upsert: true
        });

      if (uploadError) {
        console.error('Storage upload error:', uploadError);
        throw new Error(`Upload failed: ${uploadError.message}`);
      }

      // console.log('File uploaded successfully:', uploadData);

      // Get public URL for the uploaded file
      const { data: urlData } = supabase.storage
        .from('vendor_vault')
        .getPublicUrl(filePath);

      const fileUrl = urlData.publicUrl;
      // console.log('File URL generated:', fileUrl);

      // Save document metadata to database
      const documentRecord = {
        user_id: user.id,
        name: documentData.name,
        type: documentData.type,
        description: documentData.description || null,
        file_url: fileUrl,
        file_name: documentData.file.name,
        file_size: documentData.file.size,
        file_type: documentData.file.type
      };

      // console.log('Inserting document record:', documentRecord);

      const { data: dbData, error: dbError } = await supabase
        .from('vendor_documents')
        .insert(documentRecord)
        .select()
        .single();

      if (dbError) {
        console.error('Database insert error:', dbError);
        // Try to clean up the uploaded file
        try {
          await supabase.storage.from('vendor_vault').remove([filePath]);
        } catch (cleanupError) {
          console.error('Failed to cleanup uploaded file:', cleanupError);
        }
        throw new Error(`Failed to save document: ${dbError.message}`);
      }

      // console.log('Document saved successfully:', dbData);

      toast({
        title: "Upload successful",
        description: `${documentData.name} has been uploaded to your vault.`,
      });

      return {
        success: true,
        document: dbData
      };

    } catch (error: any) {
      console.error('Upload error:', error);
      const errorMessage = error.message || 'An unexpected error occurred during upload';
      
      toast({
        title: "Upload failed",
        description: errorMessage,
        variant: "destructive"
      });

      return {
        success: false,
        error: errorMessage
      };
    } finally {
      setIsUploading(false);
    }
  };

  return {
    uploadDocument,
    isUploading
  };
};
