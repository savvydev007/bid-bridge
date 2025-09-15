
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Mail, Send, X } from 'lucide-react';
import { Document } from '@/types/vendor-vault';
import { useEmailForm } from './email-dialog/useEmailForm';
import { SenderDisplay } from './email-dialog/SenderDisplay';
import { RecipientFields } from './email-dialog/RecipientFields';
import { ContentFields } from './email-dialog/ContentFields';
import { DocumentsList } from './email-dialog/DocumentsList';

interface EmailDocumentsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  documents: Document[];
  onSend: (emailData: EmailFormData) => Promise<void>;
  isLoading?: boolean;
}

export interface EmailFormData {
  recipients: string[];
  ccRecipients?: string[];
  bccRecipients?: string[];
  subject: string;
  message: string;
}

const EmailDocumentsDialog: React.FC<EmailDocumentsDialogProps> = ({
  isOpen,
  onClose,
  documents,
  onSend,
  isLoading = false
}) => {
  const {
    recipients,
    setRecipients,
    ccRecipients,
    setCcRecipients,
    bccRecipients,
    setBccRecipients,
    subject,
    setSubject,
    message,
    setMessage,
    errors,
    adminFullName,
    validateForm,
    resetForm
  } = useEmailForm(isOpen);

  const handleSend = async () => {
    const emailData = validateForm();
    if (emailData) {
      await onSend(emailData);
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-gray-200 shadow-lg z-50">
        <DialogHeader className="bg-white border-b border-gray-100 pb-4">
          <DialogTitle className="flex items-center gap-2 text-gray-900">
            <Mail className="h-5 w-5" />
            Email Documents
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 bg-white p-1">
          <SenderDisplay adminFullName={adminFullName} />
          
          <RecipientFields
            recipients={recipients}
            setRecipients={setRecipients}
            ccRecipients={ccRecipients}
            setCcRecipients={setCcRecipients}
            bccRecipients={bccRecipients}
            setBccRecipients={setBccRecipients}
            errors={errors}
          />

          <ContentFields
            subject={subject}
            setSubject={setSubject}
            message={message}
            setMessage={setMessage}
            errors={errors}
          />

          <DocumentsList documents={documents} />
        </div>

        <DialogFooter className="flex items-center gap-2 bg-white border-t border-gray-100 pt-4">
          <Button variant="outline" onClick={handleClose} disabled={isLoading}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button 
            onClick={handleSend} 
            disabled={isLoading}
            className="bg-[#004aad] hover:bg-[#ffd700] text-white hover:text-black"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Email
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EmailDocumentsDialog;
