import { supabase } from '@/integrations/supabase/client';
import { v4 as uuidv4 } from 'uuid';
import { UploadedDocument } from '@/contexts/bid-navigator';
import { toast } from 'sonner';
import { incrementUploadsUsed } from '@/hooks/billing';

/**
 * Creates a new bid project from an uploaded RFP document
 * @param mainDocument The main RFP document
 * @param supportingDocuments Any supporting documents
 * @returns The ID of the new project, or null if creation failed
 */
export const createBidProjectFromRfp = async (
  mainDocument: UploadedDocument,
  supportingDocuments: UploadedDocument[]
): Promise<string | null> => {
  try {
    // Get the current user from Supabase auth
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    
    if (userError || !user) {
      console.error('Error fetching authenticated user', userError);
      toast.error('Authentication error', {
        description: 'Please sign in to create a project'
      });
      return null;
    }
    
    const userId = user.id;
    const projectId = uuidv4();
    
    // Extract some basic metadata from the document for the project
    const projectTitle = mainDocument.name.replace(/\.[^/.]+$/, '') || 'New Bid Project';
    
    // Create the project first
    const { data: project, error: projectError } = await supabase
      .from('bid_projects')
      .insert({
        id: projectId,
        title: projectTitle,
        user_id: userId,
        status: 'active'
      })
      .select()
      .single();
    
    if (projectError) {
      console.error('Error creating bid project:', projectError);
      throw new Error(`Failed to create bid project: ${projectError.message}`);
    }
    
    // Upload the main document
    const mainDocResult = await uploadDocumentToKnowledgeBank(
      mainDocument, 
      projectId, 
      userId,
      true // is main document
    );
    
    if (!mainDocResult) {
      throw new Error('Failed to upload main document');
    }
    
    // Upload any supporting documents
    if (supportingDocuments && supportingDocuments.length > 0) {
      const uploadPromises = supportingDocuments.map(doc => 
        uploadDocumentToKnowledgeBank(doc, projectId, userId, false)
      );
      
      await Promise.all(uploadPromises);
    }
    
    // Increment the projects_used counter for the user
    await incrementProjectUsage(userId);
    
    return projectId;
  } catch (error) {
    console.error('Error in createBidProjectFromRfp:', error);
    return null;
  }
};

/**
 * Uploads a document to the knowledge bank, including storing the file in Supabase storage
 */
const uploadDocumentToKnowledgeBank = async (
  document: UploadedDocument, 
  projectId: string, 
  userId: string,
  isMainDocument: boolean
): Promise<boolean> => {
  try {
    let fileUrl = document.file_url;
    
    // If the document has a file and no file_url, upload it to Supabase storage
    if (document.file && (!fileUrl || !fileUrl.includes('supabase.co'))) {
      // console.log(`Uploading file to storage: ${document.name}`);
      
      // Generate unique file path with user ID as folder and project ID as subfolder
      const fileExt = document.name.split('.').pop() || '';
      const uniqueFileName = `${uuidv4()}.${fileExt}`;
      const filePath = `${userId}/${projectId}/${uniqueFileName}`;
      
      // 1. Upload file to Supabase storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('documents')
        .upload(filePath, document.file, {
          cacheControl: '3600',
          upsert: true
        });
      
      if (uploadError) {
        console.error('Storage upload error:', uploadError);
        throw new Error(`Storage error: ${uploadError.message}`);
      }
      
      // Get public URL for the uploaded file
      fileUrl = supabase.storage
        .from('documents')
        .getPublicUrl(uploadData?.path || filePath).data.publicUrl;
      
      // console.log('File uploaded successfully to storage, URL:', fileUrl);
    } else if (!fileUrl) {
      // If no file and no URL, create a placeholder URL
      fileUrl = `https://placeholder.documents/${document.id}`;
    }
    
    // 2. Save document metadata to knowledge_bank_documents table - no longer storing content
    const { data, error } = await supabase
      .from('knowledge_bank_documents')
      .insert({
        file_name: document.name,
        document_type: document.type || 'supporting',
        file_type: document.file?.type || 'text/plain',
        file_size: document.file?.size || 0,
        bid_project_id: projectId,
        user_id: userId,
        is_main_document: isMainDocument,
        file_url: fileUrl // Now using the actual Supabase storage URL
      });
      
    if (error) {
      console.error('Error uploading document to knowledge bank:', error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error in uploadDocumentToKnowledgeBank:', error);
    return false;
  }
};

/**
 * Increments the projects_used counter for the user
 */
const incrementProjectUsage = async (userId: string): Promise<void> => {
  try {
    // Check if the user has a subscription_limits record
    const { data: existingLimits, error: limitsError } = await supabase
      .from('subscription_limits')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    
    if (limitsError) {
      console.error('Error checking subscription limits:', limitsError);
      return;
    }
    
    if (existingLimits) {
      // Update existing record
      await supabase
        .from('subscription_limits')
        .update({
          projects_used: (existingLimits.projects_used || 0) + 1
        })
        .eq('user_id', userId);
    } else {
      // Create a new record with default values
      await supabase
        .from('subscription_limits')
        .insert({
          user_id: userId,
          projects_used: 1,
          projects_limit: 3, // Default limit
          uploads_used: 0,
          uploads_limit: 5 // Default limit
        });
    }
  } catch (error) {
    console.error('Error incrementing project usage:', error);
  }
};
