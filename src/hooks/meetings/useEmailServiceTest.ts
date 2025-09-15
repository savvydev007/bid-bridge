
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export const useEmailServiceTest = () => {
  const [isTesting, setIsTesting] = useState(false);

  const testEmailService = async () => {
    setIsTesting(true);
    console.log('🧪 Testing email service...');

    try {
      const testData = {
        meeting: {
          id: 'test-meeting-id',
          title: 'Email Service Test',
          description: 'This is a test to verify email functionality',
          start_time: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour from now
          end_time: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
        },
        participants: [
          { email: 'test@example.com' }
        ],
        organizer: {
          name: 'Test Organizer',
          email: 'organizer@example.com'
        }
      };

      const { data, error } = await supabase.functions.invoke('send-meeting-invitations', {
        body: testData,
      });

      console.log('🧪 Test result:', { data, error });

      if (error) {
        console.error('❌ Email service test failed:', error);
        toast.error(`Email service test failed: ${error.message}`);
        return false;
      }

      console.log('✅ Email service test successful');
      toast.success('Email service is working correctly');
      return true;
    } catch (error: any) {
      console.error('💥 Email service test error:', error);
      toast.error(`Email service test error: ${error.message}`);
      return false;
    } finally {
      setIsTesting(false);
    }
  };

  return {
    testEmailService,
    isTesting,
  };
};
