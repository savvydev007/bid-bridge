
import React, { useState } from 'react';
import DocumentUploadForm from '../team-sync/documents/DocumentUploadForm';
import DocumentsList from './DocumentsList';
import EmailDocumentsDialog from './EmailDocumentsDialog';
import { useVendorVaultDocuments } from './hooks/useVendorVaultDocuments';
import { useVendorVaultUpload } from '@/hooks/use-vendor-vault-upload';
import { useEmailDocuments } from './hooks/useEmailDocuments';
import { Document } from '@/types/vendor-vault';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const VendorVaultDocuments: React.FC = () => {
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [selectedDocuments, setSelectedDocuments] = useState<Document[]>([]);
  const { documents, isLoading, error, refetch } = useVendorVaultDocuments();
  const { uploadDocument, isUploading } = useVendorVaultUpload();
  const { sendDocuments, isLoading: isSending, error: emailError, clearError } = useEmailDocuments();
  const { toast } = useToast();

  const handleUpload = async (file: File) => {
    const result = await uploadDocument({
      file,
      name: file.name,
      type: 'general',
      description: undefined
    });

    if (result.success) {
      refetch();
    }
  };

  const handleEmailDocuments = (docs: Document[]) => {
    console.log('handleEmailDocuments called with:', docs.length, 'documents');
    // Clear any previous errors
    clearError();
    setSelectedDocuments(docs);
    setIsEmailDialogOpen(true);
  };

  const handleSendEmail = async (emailData: any) => {
    try {
      clearError();
      console.log('Attempting to send email with data:', emailData);
      console.log('Selected documents:', selectedDocuments.length, 'documents');
      
      if (!selectedDocuments || selectedDocuments.length === 0) {
        throw new Error('No documents selected for sending');
      }
      
      const result = await sendDocuments(selectedDocuments, emailData);
      
      // console.log('Email send result:', result);
      
      // Show success toast
      toast({
        title: "✅ Email sent successfully!",
        description: `${selectedDocuments.length} document(s) sent to ${emailData.recipients.length} recipient(s)`,
        variant: "default",
      });
      
      // Close dialog and clear selection
      setIsEmailDialogOpen(false);
      setSelectedDocuments([]);
    } catch (error: any) {
      console.error('Email send error:', error);
      
      let errorMessage = "Failed to send email";
      
      if (error.message.includes('authentication')) {
        errorMessage = "Authentication failed. Please try logging out and back in.";
      } else if (error.message.includes('RESEND_API_KEY')) {
        errorMessage = "Email service not configured. Please contact support.";
      } else if (error.message.includes('Empty request body')) {
        errorMessage = "Request failed to reach server. Please try again.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "❌ Failed to send email",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };

  const handleCloseEmailDialog = () => {
    clearError();
    setIsEmailDialogOpen(false);
    setSelectedDocuments([]);
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">Error loading documents</div>
        <Button onClick={refetch}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DocumentUploadForm
            onUpload={handleUpload}
            isUploading={isUploading}
            isPending={isUploading}
          />
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Your Documents
            </CardTitle>
            {documents.length > 0 && (
              <Button
                onClick={() => handleEmailDocuments(documents)}
                className="flex items-center gap-2"
              >
                <Mail className="h-4 w-4" />
                Email All Documents
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <DocumentsList
            documents={documents}
            isLoading={isLoading}
            onEmailDocuments={handleEmailDocuments}
            onRefresh={refetch}
          />
        </CardContent>
      </Card>

      {/* Email Dialog */}
      <EmailDocumentsDialog
        isOpen={isEmailDialogOpen}
        onClose={handleCloseEmailDialog}
        documents={selectedDocuments}
        onSend={handleSendEmail}
        isLoading={isSending}
      />
    </div>
  );
};
