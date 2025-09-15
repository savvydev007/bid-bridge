
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export const useNotificationState = () => {
  const { toast } = useToast();
  const [emailDigest, setEmailDigest] = useState('weekly');
  
  // Email notifications
  const [emailSectionEnabled, setEmailSectionEnabled] = useState(true);
  const [emailBidAlerts, setEmailBidAlerts] = useState(true);
  const [emailSystemUpdates, setEmailSystemUpdates] = useState(true);
  const [emailPaymentReminders, setEmailPaymentReminders] = useState(true);
  
  // Push notifications
  const [pushSectionEnabled, setPushSectionEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [pushBidAlerts, setPushBidAlerts] = useState(true);
  const [pushSystemUpdates, setPushSystemUpdates] = useState(false);
  const [pushMessages, setPushMessages] = useState(true);
  
  // In-app notifications
  const [inAppSectionEnabled, setInAppSectionEnabled] = useState(true);
  const [inAppBidAlerts, setInAppBidAlerts] = useState(true);
  const [inAppSystemUpdates, setInAppSystemUpdates] = useState(true);
  const [inAppMessages, setInAppMessages] = useState(true);
  
  // Auto-reminders
  const [autoReminders, setAutoReminders] = useState(true);
  const [reminderFrequency, setReminderFrequency] = useState('daily');

  const handleSectionToggle = (section: string, enabled: boolean) => {
    toast({
      title: `${section} ${enabled ? 'enabled' : 'disabled'}`,
      description: `All ${section.toLowerCase()} notifications have been ${enabled ? 'enabled' : 'disabled'}.`,
    });
  };
  
  const handleSavePreferences = () => {
    toast({
      title: "Notification Preferences Saved",
      description: "Your notification preferences have been updated successfully.",
    });
  };

  return {
    emailDigest,
    setEmailDigest,
    emailSectionEnabled,
    setEmailSectionEnabled,
    emailBidAlerts, 
    setEmailBidAlerts,
    emailSystemUpdates,
    setEmailSystemUpdates,
    emailPaymentReminders,
    setEmailPaymentReminders,
    pushSectionEnabled,
    setPushSectionEnabled,
    pushEnabled,
    setPushEnabled,
    pushBidAlerts,
    setPushBidAlerts,
    pushSystemUpdates,
    setPushSystemUpdates,
    pushMessages,
    setPushMessages,
    inAppSectionEnabled,
    setInAppSectionEnabled,
    inAppBidAlerts,
    setInAppBidAlerts,
    inAppSystemUpdates,
    setInAppSystemUpdates,
    inAppMessages,
    setInAppMessages,
    autoReminders,
    setAutoReminders,
    reminderFrequency,
    setReminderFrequency,
    handleSectionToggle,
    handleSavePreferences
  };
};
