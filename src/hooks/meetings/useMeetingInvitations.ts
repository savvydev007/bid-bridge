
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface MeetingInvitationData {
  meeting: {
    id: string;
    title: string;
    description?: string;
    start_time: string;
    end_time: string;
    meeting_link?: string;
  };
  participants: Array<{
    email: string;
    name?: string;
  }>;
  organizer: {
    name: string;
    email: string;
  };
}

export const useMeetingInvitations = () => {
  const [isSending, setIsSending] = useState(false);

  const sendMeetingInvitations = async (data: MeetingInvitationData) => {
    setIsSending(true);
    
    try {
      console.log('Sending meeting invitations via edge function:', data);
      
      const { data: result, error } = await supabase.functions.invoke('send-meeting-invitations', {
        body: data
      });

      if (error) {
        console.error('Error invoking edge function:', error);
        throw new Error(error.message || 'Failed to send invitations');
      }

      console.log('Invitation result:', result);
      return result?.success || false;
    } catch (error) {
      console.error('Error sending meeting invitations:', error);
      throw error;
    } finally {
      setIsSending(false);
    }
  };

  return {
    sendMeetingInvitations,
    isSending
  };
};
