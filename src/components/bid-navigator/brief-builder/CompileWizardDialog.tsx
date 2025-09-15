
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText, Send, X } from 'lucide-react';
import { GeneratedDocument } from './types';

interface CompileWizardDialogProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDocuments: GeneratedDocument[];
  onSendSuccess: () => void;
}

const CompileWizardDialog: React.FC<CompileWizardDialogProps> = ({
  isOpen,
  onClose,
  selectedDocuments,
  onSendSuccess
}) => {
  const [emails, setEmails] = useState<string>('');
  const [subject, setSubject] = useState<string>(`Documents from BIDBridgeVen`);
  const [message, setMessage] = useState<string>('Please find the attached documents.');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [emailsError, setEmailsError] = useState<string>('');
  
  const validateEmails = (emailStr: string): boolean => {
    // Empty check
    if (!emailStr.trim()) {
      setEmailsError('At least one email address is required');
      return false;
    }
    
    // Split by commas and validate each email
    const emailList = emailStr.split(',').map(e => e.trim());
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    const invalidEmails = emailList.filter(email => !emailRegex.test(email));
    
    if (invalidEmails.length > 0) {
      setEmailsError(`Invalid email address${invalidEmails.length > 1 ? 'es' : ''}: ${invalidEmails.join(', ')}`);
      return false;
    }
    
    setEmailsError('');
    return true;
  };
  
  const handleSend = async () => {
    if (!validateEmails(emails)) {
      return;
    }
    
    setIsSending(true);
    
    // Simulate sending process
    try {
      // In a real implementation, this would make an API call to send the documents
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Call success callback
      onSendSuccess();
      
      // Reset form
      setEmails('');
      setSubject(`Documents from BIDBridgeVen`);
      setMessage('Please find the attached documents.');
    } catch (error) {
      console.error('Error sending documents:', error);
    } finally {
      setIsSending(false);
    }
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="text-[#004aad] flex items-center gap-2">
            <Send className="h-5 w-5" />
            Compile Wizard
          </DialogTitle>
          <DialogDescription>
            Send selected documents via email as PDF attachments.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Selected documents list */}
          <div className="space-y-2">
            <Label>Selected Documents ({selectedDocuments.length})</Label>
            <div className="max-h-32 overflow-y-auto border rounded-md p-2 bg-gray-50">
              {selectedDocuments.map((doc, index) => (
                <div key={index} className="flex items-center gap-2 text-sm py-1">
                  <FileText className="h-4 w-4 text-[#007bff]" />
                  <span>{doc.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Email addresses */}
          <div className="space-y-2">
            <Label htmlFor="emails">Email Recipient(s) <span className="text-red-500">*</span></Label>
            <Input 
              id="emails"
              value={emails}
              onChange={(e) => {
                setEmails(e.target.value);
                if (emailsError) validateEmails(e.target.value);
              }}
              placeholder="email@example.com, another@example.com"
              className={emailsError ? "border-red-500" : ""}
            />
            {emailsError && (
              <p className="text-red-500 text-sm">{emailsError}</p>
            )}
            <p className="text-xs text-gray-500">Separate multiple email addresses with commas.</p>
          </div>
          
          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="subject">Email Subject</Label>
            <Input 
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject line for the email"
            />
          </div>
          
          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Message (Optional)</Label>
            <Textarea 
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add a message to accompany the documents..."
              className="min-h-[80px]"
            />
          </div>
        </div>
        
        <DialogFooter className="flex justify-between sm:justify-end gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSending}
          >
            <X className="mr-1 h-4 w-4" /> Cancel
          </Button>
          <Button 
            onClick={handleSend} 
            disabled={isSending || selectedDocuments.length === 0}
            className="bg-[#007bff] hover:bg-[#0056b3] text-white"
          >
            {isSending ? (
              <>Sending...</>
            ) : (
              <><Send className="mr-1 h-4 w-4" /> Send Documents</>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CompileWizardDialog;
