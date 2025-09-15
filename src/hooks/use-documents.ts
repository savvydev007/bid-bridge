import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Document } from '@/types/vendor-vault';
import { useFileUpload } from './use-file-upload';
import { checkAndRefreshSession } from '@/hooks/auth/utils';

// Max items per page for pagination
const ITEMS_PER_PAGE = 15;

export const useDocuments = (page = 1) => {
  const queryClient = useQueryClient();
  const { uploadFile } = useFileUpload();
  const [isUploading, setIsUploading] = useState(false);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  
  // Fetch paginated documents
  const { data: documents, isLoading, isError, refetch } = useQuery({
    queryKey: ['vendor-documents', page],
    queryFn: async () => {
      try {
        // console.log('Fetching documents for page:', page);
        
        // Get current user
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
          // console.log('No authenticated user found');
          return { documents: [], totalCount: 0 };
        }
        
        const userId = user.id;
        // console.log('Fetching documents for user:', userId);
        
        // Get total count first
        const { count, error: countError } = await supabase
          .from('vendor_documents')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', userId);
          
        if (countError) {
          console.error('Error counting documents:', countError);
          throw countError;
        }
        
        // Set total documents and calculate pages
        const totalCount = count || 0;
        setTotalDocuments(totalCount);
        setTotalPages(Math.ceil(totalCount / ITEMS_PER_PAGE));
        
        // Now get the paginated data
        const { data, error } = await supabase
          .from('vendor_documents')
          .select('*')
          .eq('user_id', userId)
          .order('uploaded_at', { ascending: false })
          .range((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE - 1);
        
        if (error) {
          console.error('Error fetching documents:', error);
          throw error;
        }
        
        // console.log('Fetched documents:', data);
        
        // Transform to match our Document type
        const transformedDocs = (data || []).map((doc: any) => ({
          id: doc.id,
          name: doc.name,
          type: doc.type,
          description: doc.description || '',
          fileUrl: doc.file_url,
          fileName: doc.file_name,
          fileSize: doc.file_size,
          fileType: doc.file_type,
          uploadedAt: doc.uploaded_at
        })) as Document[];
        
        return { documents: transformedDocs, totalCount };
      } catch (error) {
        console.error('Error fetching documents:', error);
        return { documents: [], totalCount: 0 };
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
  
  // Generate secure download URL - simplified approach
  const getSecureDownloadUrl = async (fileUrl: string, fileName: string) => {
    try {
      // console.log('Generating secure download URL for:', fileName);
      // console.log('Original URL:', fileUrl);
      
      // First, try to use the original URL directly
      if (fileUrl && fileUrl.includes('supabase')) {
        return { 
          url: fileUrl,
          isPdf: fileName.toLowerCase().endsWith('.pdf') 
        };
      }
      
      // If the URL doesn't work directly, try to extract bucket and path
      try {
        const url = new URL(fileUrl);
        const pathParts = url.pathname.split('/');
        
        // Look for storage in the path to find bucket name
        const storageIndex = pathParts.findIndex(part => part === 'storage');
        if (storageIndex !== -1 && storageIndex + 3 < pathParts.length) {
          const bucketName = pathParts[storageIndex + 3];
          const filePath = pathParts.slice(storageIndex + 4).join('/');
          
          // console.log('Extracted - Bucket:', bucketName, 'Path:', filePath);
          
          // Generate a signed URL that expires in 5 minutes
          const { data, error } = await supabase
            .storage
            .from(bucketName)
            .createSignedUrl(filePath, 300); // 300 seconds = 5 minutes
            
          if (!error && data?.signedUrl) {
            return { 
              url: data.signedUrl,
              isPdf: fileName.toLowerCase().endsWith('.pdf') 
            };
          }
        }
      } catch (urlError) {
        console.error('Error parsing URL for signed URL generation:', urlError);
      }
      
      // Fallback to original URL
      return { 
        url: fileUrl, 
        isPdf: fileName.toLowerCase().endsWith('.pdf') 
      };
    } catch (error) {
      console.error('Error getting secure download URL:', error);
      // Always return the original URL as fallback
      return { 
        url: fileUrl, 
        isPdf: fileName.toLowerCase().endsWith('.pdf') 
      };
    }
  };
  
  // Upload document
  const uploadDocument = async (documentData: Omit<Document, 'id' | 'uploadedAt'>) => {
    setIsUploading(true);
    
    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        toast.error('You must be logged in to upload documents');
        return;
      }
      
      const userId = user.id;
      // console.log('Uploading document for user:', userId);
      
      // Insert the document record
      const { data, error } = await supabase
        .from('vendor_documents')
        .insert({
          user_id: userId,
          name: documentData.name,
          type: documentData.type,
          description: documentData.description || null,
          file_url: documentData.fileUrl,
          file_name: documentData.fileName,
          file_size: documentData.fileSize,
          file_type: documentData.fileType
        })
        .select()
        .single();
        
      if (error) {
        console.error('Error inserting document:', error);
        if (error.message?.includes('auth') || error.message?.includes('JWT') || error.message?.includes('permission')) {
          toast.error('Authentication error. Please sign in again to upload documents.');
        } else {
          throw error;
        }
        return null;
      }
      
      // console.log('Document uploaded successfully:', data);
      
      // Refresh documents list
      queryClient.invalidateQueries({ queryKey: ['vendor-documents'] });
      
      return data;
    } catch (error) {
      console.error('Error uploading document:', error);
      throw error;
    } finally {
      setIsUploading(false);
    }
  };
  
  // Update document
  const updateDocument = async (id: string, updates: Partial<Document>) => {
    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        toast.error('Authentication session expired. Please sign in again.');
        return;
      }
      
      const userId = user.id;
      
      const { error } = await supabase
        .from('vendor_documents')
        .update({
          name: updates.name,
          type: updates.type,
          description: updates.description || null
        })
        .eq('id', id)
        .eq('user_id', userId);
        
      if (error) {
        console.error('Error updating document:', error);
        throw error;
      }
      
      // Refresh documents list
      queryClient.invalidateQueries({ queryKey: ['vendor-documents'] });
    } catch (error) {
      console.error('Error updating document:', error);
      throw error;
    }
  };
  
  // Delete document
  const deleteDocument = async (id: string) => {
    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        toast.error('Authentication session expired. Please sign in again.');
        return;
      }
      
      const userId = user.id;
      
      // First get the document to delete the file
      const { data: document, error: fetchError } = await supabase
        .from('vendor_documents')
        .select('file_url')
        .eq('id', id)
        .eq('user_id', userId)
        .single();
        
      if (fetchError) {
        console.error('Error fetching document for deletion:', fetchError);
        throw fetchError;
      }
      
      // Delete from database
      const { error: deleteError } = await supabase
        .from('vendor_documents')
        .delete()
        .eq('id', id)
        .eq('user_id', userId);
        
      if (deleteError) {
        console.error('Error deleting document:', deleteError);
        throw deleteError;
      }
      
      // Attempt to remove file from storage if possible
      try {
        if (document && document.file_url) {
          const url = new URL(document.file_url);
          const pathParts = url.pathname.split('/');
          const bucketName = pathParts[pathParts.indexOf('storage') + 3];
          const filePath = pathParts.slice(pathParts.indexOf(bucketName) + 1).join('/');
          await supabase.storage.from(bucketName).remove([filePath]);
        }
      } catch (storageError) {
        console.error('Error removing file from storage:', storageError);
        // Continue anyway as the database record is deleted
      }
      
      // Refresh documents list
      queryClient.invalidateQueries({ queryKey: ['vendor-documents'] });
    } catch (error) {
      console.error('Error deleting document:', error);
      throw error;
    }
  };
  
  return {
    documents: documents?.documents || [],
    totalDocuments,
    totalPages,
    currentPage: page,
    isLoading,
    isError,
    isUploading,
    uploadDocument,
    updateDocument,
    deleteDocument,
    getSecureDownloadUrl,
    refetch
  };
};
