
import { supabase } from '@/integrations/supabase/client';
import { v4 as uuidv4 } from 'uuid';
import { UploadedDocument } from '@/contexts/bid-navigator';
import { toast } from 'sonner';

// Interface for upload result
interface UploadResult {
  success: boolean;
  document?: UploadedDocument;
  error?: string;
}

/**
 * Uploads a document to Supabase storage and saves metadata to knowledge_bank_documents table
 */
export const uploadDocumentToSupabase = async (
  file: File,
  userId: string,
  projectId?: string,
  isMainDocument: boolean = false
): Promise<UploadResult> => {
  try {
    // Get authenticated user if not provided
    if (!userId) {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        return {
          success: false, 
          error: 'Authentication required to upload documents'
        };
      }
      userId = user.id;
    }
    
    // Generate unique file path with user ID as folder
    const fileExt = file.name.split('.').pop() || '';
    const uniqueFileName = `${uuidv4()}.${fileExt}`;
    const filePath = `${userId}/${uniqueFileName}`;
    
    // console.log(`Uploading file to storage: ${filePath}`);
    
    // 1. Upload file to Supabase storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      });
    
    if (uploadError) {
      console.error('Storage upload error:', uploadError);
      return {
        success: false,
        error: `Storage error: ${uploadError.message}`
      };
    }
    
    // 2. Get public URL for the uploaded file
    const fileUrl = supabase.storage
      .from('documents')
      .getPublicUrl(uploadData?.path || filePath).data.publicUrl;
    
    // console.log('File uploaded successfully, URL:', fileUrl);
    
    // 3. Save document metadata to knowledge_bank_documents table - no longer storing content
    const docData = {
      user_id: userId,
      bid_project_id: projectId || null,
      file_name: file.name,
      file_size: file.size,
      file_type: file.type,
      file_url: fileUrl,
      document_type: determineDocumentType(file),
      is_main_document: isMainDocument
    };
    
    const { data: dbData, error: dbError } = await supabase
      .from('knowledge_bank_documents')
      .insert(docData)
      .select()
      .single();
    
    if (dbError) {
      console.error('Database error:', dbError);
      return {
        success: false,
        error: `Database error: ${dbError.message}`
      };
    }
    
    // 4. Return the document with all metadata
    const uploadedDocument: UploadedDocument = {
      id: dbData.id,
      name: dbData.file_name,
      type: dbData.document_type,
      file: file,
      file_url: dbData.file_url,
      isMainDocument: dbData.is_main_document,
      uploadDate: new Date(),
      size: file.size
    };
    
    return {
      success: true,
      document: uploadedDocument
    };
    
  } catch (error: any) {
    console.error('Unhandled error in document upload:', error);
    return {
      success: false,
      error: `Unexpected error: ${error.message || 'Unknown error'}`
    };
  }
};

/**
 * Determine document type based on file extension and mimetype
 */
const determineDocumentType = (file: File): string => {
  const fileName = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();
  
  if (fileName.includes('rfp') || fileName.includes('request for proposal')) {
    return 'RFP';
  } else if (fileName.includes('rfq') || fileName.includes('request for quote')) {
    return 'RFQ';
  } else if (fileName.includes('rfi') || fileName.includes('request for information')) {
    return 'RFI';
  } else if (mimeType.includes('pdf')) {
    return 'PDF';
  } else if (mimeType.includes('word') || fileName.endsWith('.doc') || fileName.endsWith('.docx')) {
    return 'DOC';
  } else {
    return 'supporting';
  }
};

/**
 * Converts a database document to an UploadedDocument object
 */
export const convertDbDocumentToUploaded = (dbData: any, file: File): UploadedDocument => {
  const document: UploadedDocument = {
    id: dbData.id,
    file, // Pass the file object
    name: dbData.file_name,
    type: dbData.document_type || 'unknown',
    size: file.size,
    uploadDate: new Date(),
    file_url: dbData.file_url,
    isMainDocument: dbData.is_main_document
  };
  
  return document;
};
