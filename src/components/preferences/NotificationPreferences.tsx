
import React from 'react';
import { Button } from '@/components/ui/button';
import EmailNotifications from './notification/EmailNotifications';
import DigestEmailSettings from './notification/DigestEmailSettings';
import PushNotifications from './notification/PushNotifications';
import InAppNotifications from './notification/InAppNotifications';
import AutoRemindersSettings from './notification/AutoRemindersSettings';
import { useNotificationState } from './notification/hooks/useNotificationState';

const NotificationPreferences = () => {
  const {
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
  } = useNotificationState();

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Notification Preferences</h2>
      
      <div className="space-y-8">
        <AutoRemindersSettings 
          autoReminders={autoReminders}
          setAutoReminders={setAutoReminders}
          reminderFrequency={reminderFrequency}
          setReminderFrequency={setReminderFrequency}
        />
        
        <EmailNotifications 
          emailSectionEnabled={emailSectionEnabled}
          setEmailSectionEnabled={setEmailSectionEnabled}
          emailBidAlerts={emailBidAlerts}
          setEmailBidAlerts={setEmailBidAlerts}
          emailSystemUpdates={emailSystemUpdates}
          setEmailSystemUpdates={setEmailSystemUpdates}
          emailPaymentReminders={emailPaymentReminders}
          setEmailPaymentReminders={setEmailPaymentReminders}
          handleSectionToggle={handleSectionToggle}
        />
        
        <DigestEmailSettings 
          emailDigest={emailDigest}
          setEmailDigest={setEmailDigest}
          emailSectionEnabled={emailSectionEnabled}
        />
        
        <PushNotifications 
          pushSectionEnabled={pushSectionEnabled}
          setPushSectionEnabled={setPushSectionEnabled}
          pushEnabled={pushEnabled}
          setPushEnabled={setPushEnabled}
          pushBidAlerts={pushBidAlerts}
          setPushBidAlerts={setPushBidAlerts}
          pushSystemUpdates={pushSystemUpdates}
          setPushSystemUpdates={setPushSystemUpdates}
          pushMessages={pushMessages}
          setPushMessages={setPushMessages}
          handleSectionToggle={handleSectionToggle}
        />
        
        <InAppNotifications 
          inAppSectionEnabled={inAppSectionEnabled}
          setInAppSectionEnabled={setInAppSectionEnabled}
          inAppBidAlerts={inAppBidAlerts}
          setInAppBidAlerts={setInAppBidAlerts}
          inAppSystemUpdates={inAppSystemUpdates}
          setInAppSystemUpdates={setInAppSystemUpdates}
          inAppMessages={inAppMessages}
          setInAppMessages={setInAppMessages}
          handleSectionToggle={handleSectionToggle}
        />
        
        <div className="flex justify-end">
          <Button 
            onClick={handleSavePreferences}
            className="bg-[#004aad] border border-black hover:bg-[#007bff] hover:text-black text-white"
          >
            Save Notification Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPreferences;
