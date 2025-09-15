
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useBusinessDetails } from '@/hooks/use-business-details';
import { supabase } from '@/integrations/supabase/client';
import { EmailFormData } from '../EmailDocumentsDialog';

export const useEmailForm = (isOpen: boolean) => {
  const { user } = useAuth();
  const { businessDetails } = useBusinessDetails();
  const [recipients, setRecipients] = useState('');
  const [ccRecipients, setCcRecipients] = useState('');
  const [bccRecipients, setBccRecipients] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [adminFullName, setAdminFullName] = useState<string>('VendorVault');

  // Generate email signature from business details
  const generateEmailSignature = () => {
    if (!businessDetails) return '';
    
    const {
      email_signature_name,
      email_signature_title,
      email_signature_company,
      email_signature_phone,
      email_signature_email
    } = businessDetails;

    // Only generate signature if at least name exists
    if (!email_signature_name) return '';

    let signature = '\n\nBest regards,';
    if (email_signature_name) signature += `\n${email_signature_name}`;
    if (email_signature_title) signature += `\n${email_signature_title}`;
    if (email_signature_company) signature += `\n${email_signature_company}`;
    
    // Add contact line if phone or email exists
    const contactParts = [];
    if (email_signature_phone) contactParts.push(email_signature_phone);
    if (email_signature_email) contactParts.push(email_signature_email);
    if (contactParts.length > 0) {
      signature += `\n${contactParts.join(' | ')}`;
    }

    return signature;
  };

  // Initialize message with signature when dialog opens
  useEffect(() => {
    if (isOpen && businessDetails) {
      const signature = generateEmailSignature();
      if (signature && !message.includes('Best regards,')) {
        setMessage(prev => {
          // If message is empty or only contains whitespace, start fresh with signature
          if (!prev.trim()) {
            return signature.trim();
          }
          // If message has content but no signature, append it
          return prev + signature;
        });
      }
    }
  }, [isOpen, businessDetails]);

  // Fetch admin's full name when dialog opens
  useEffect(() => {
    if (isOpen && user?.id) {
      const fetchAdminName = async () => {
        try {
          const { data: profile, error } = await supabase
            .from('user_profiles')
            .select('full_name')
            .eq('user_id', user.id)
            .single();

          if (!error && profile?.full_name) {
            setAdminFullName(profile.full_name);
          } else {
            setAdminFullName('VendorVault');
          }
        } catch (error) {
          console.error('Error fetching admin name:', error);
          setAdminFullName('VendorVault');
        }
      };

      fetchAdminName();
    }
  }, [isOpen, user?.id]);

  const validateEmails = (emailString: string, fieldName: string): string[] | null => {
    if (!emailString.trim()) return [];
    
    const emails = emailString.split(',').map(email => email.trim()).filter(email => email);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    for (const email of emails) {
      if (!emailRegex.test(email)) {
        setErrors(prev => ({ ...prev, [fieldName]: `Invalid email format: ${email}` }));
        return null;
      }
    }
    
    setErrors(prev => ({ ...prev, [fieldName]: '' }));
    return emails;
  };

  const validateForm = (): EmailFormData | null => {
    const toEmails = validateEmails(recipients, 'recipients');
    const ccEmails = validateEmails(ccRecipients, 'ccRecipients');
    const bccEmails = validateEmails(bccRecipients, 'bccRecipients');
    
    if (toEmails === null || ccEmails === null || bccEmails === null) {
      return null;
    }
    
    if (toEmails.length === 0) {
      setErrors(prev => ({ ...prev, recipients: 'At least one recipient is required' }));
      return null;
    }
    
    if (!subject.trim()) {
      setErrors(prev => ({ ...prev, subject: 'Subject is required' }));
      return null;
    }

    return {
      recipients: toEmails,
      ccRecipients: ccEmails.length > 0 ? ccEmails : undefined,
      bccRecipients: bccEmails.length > 0 ? bccEmails : undefined,
      subject: subject.trim(),
      message: message.trim()
    };
  };

  const resetForm = () => {
    setRecipients('');
    setCcRecipients('');
    setBccRecipients('');
    setSubject('');
    setMessage('');
    setErrors({});
  };

  return {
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
  };
};
