
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Document } from '@/types/vendor-vault';
import { EmailFormData } from '../EmailDocumentsDialog';

export const useEmailDocuments = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendDocuments = async (documents: Document[], emailData: EmailFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      console.log('Starting email send process...');
      console.log('Documents to send:', documents.length);
      console.log('Email data:', emailData);
      
      // Get the current session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Session error:', sessionError);
        throw new Error(`Session error: ${sessionError.message}`);
      }
      
      if (!session) {
        console.error('No active session found');
        throw new Error('No active session. Please log in again.');
      }

      // console.log('Session found, user ID:', session.user.id);

      const requestBody = {
        recipients: emailData.recipients,
        ccRecipients: emailData.ccRecipients,
        bccRecipients: emailData.bccRecipients,
        subject: emailData.subject,
        message: emailData.message,
        documents: documents.map(doc => ({
          id: doc.id,
          name: doc.name,
          fileUrl: doc.fileUrl,
          fileSize: doc.fileSize,
          fileType: doc.fileType
        }))
      };

      console.log('Sending request to edge function with body:', JSON.stringify(requestBody, null, 2));

      // Use fetch directly to ensure proper request formatting
      const response = await fetch('https://ffwvggcdyxdrsbbpojzq.supabase.co/functions/v1/send-vendor-documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmd3ZnZ2NkeXhkcnNiYnBvanpxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA4NDg5MTAsImV4cCI6MjA1NjQyNDkxMH0.SX-XZAZ14PYJbuGyGZC6HsIl9nlFNCrpuZ3viXZNPGc',
        },
        body: JSON.stringify(requestBody)
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error:', errorText);
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log('Edge function response:', data);

      if (!data.success) {
        console.error('Email service returned failure:', data);
        throw new Error(data.error || 'Email sending failed');
      }

      // console.log('Email sent successfully:', data);

      return {
        success: true,
        messageId: data.messageId,
        recipientCount: data.recipientCount,
        documentCount: data.documentCount
      };
    } catch (err) {
      console.error('Email sending error:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sendDocuments,
    isLoading,
    error,
    clearError: () => setError(null)
  };
};
