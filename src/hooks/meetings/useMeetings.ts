import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { getMeetingHelpers } from './useMeetingsHelpers';

export interface Meeting {
  id: string;
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  status: 'scheduled' | 'active' | 'completed' | 'cancelled';
  meeting_link?: string;
  google_event_id?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  participants: MeetingParticipant[];
}

export interface MeetingParticipant {
  id: string;
  meeting_id: string;
  user_id: string;
  email: string;
  status: 'invited' | 'accepted' | 'declined';
  response: 'pending' | 'yes' | 'no' | 'maybe';
  created_at: string;
}

export interface CreateMeetingData {
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  participant_emails: string[];
  is_instant?: boolean;
}

export const useMeetings = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch all meetings for the current user
  const { data: meetings = [], isLoading: meetingsLoading, error } = useQuery({
    queryKey: ['meetings', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data: meetingsData, error: meetingsError } = await supabase
        .from('scheduled_meetings')
        .select(`
          *,
          meeting_participants (
            id,
            meeting_id,
            user_id,
            email,
            status,
            response,
            created_at
          )
        `)
        .eq('user_id', user.id)
        .order('start_time', { ascending: true });

      if (meetingsError) {
        console.error('Error fetching meetings:', meetingsError);
        throw meetingsError;
      }

      return (meetingsData || []).map(meeting => ({
        ...meeting,
        participants: meeting.meeting_participants || []
      })) as Meeting[];
    },
    enabled: !!user,
  });

  // Create meeting mutation
  const createMeeting = useMutation({
    mutationFn: async (meetingData: CreateMeetingData) => {
      if (!user) throw new Error('User not authenticated');

      console.log('Creating meeting:', meetingData);

      // Generate meeting link for instant meetings
      const meeting_link = meetingData.is_instant 
        ? `${window.location.origin}/collab-hub/meeting/${crypto.randomUUID()}`
        : undefined;

      // Create the meeting
      const { data: meeting, error: meetingError } = await supabase
        .from('scheduled_meetings')
        .insert({
          title: meetingData.title,
          description: meetingData.description,
          start_time: meetingData.start_time,
          end_time: meetingData.end_time,
          user_id: user.id,
          status: meetingData.is_instant ? 'active' : 'scheduled',
          meeting_link
        })
        .select()
        .single();

      if (meetingError) {
        console.error('Error creating meeting:', meetingError);
        throw meetingError;
      }

      console.log('Meeting created:', meeting);

      // Add participants
      if (meetingData.participant_emails.length > 0) {
        const participants = meetingData.participant_emails.map(email => ({
          meeting_id: meeting.id,
          user_id: user.id, // For now, using current user. In real app, you'd lookup user by email
          email,
          status: 'invited' as const,
          response: 'pending' as const
        }));

        const { error: participantsError } = await supabase
          .from('meeting_participants')
          .insert(participants);

        if (participantsError) {
          console.error('Error adding participants:', participantsError);
          // Don't throw here, meeting was created successfully
        }
      }

      return meeting;
    },
    onSuccess: (meeting) => {
      console.log('Meeting created successfully:', meeting);
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
      toast.success(`Meeting "${meeting.title}" created successfully`);
    },
    onError: (error: any) => {
      console.error('Error creating meeting:', error);
      toast.error(`Failed to create meeting: ${error.message}`);
    }
  });

  // Add the missing updateMeeting mutation
  const updateMeeting = useMutation({
    mutationFn: async ({ meetingId, updates }: { 
      meetingId: string; 
      updates: Partial<Pick<Meeting, 'title' | 'description' | 'start_time' | 'end_time'>>
    }) => {
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('scheduled_meetings')
        .update(updates)
        .eq('id', meetingId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
      toast.success('Meeting updated successfully');
    },
    onError: (error: any) => {
      console.error('Error updating meeting:', error);
      toast.error(`Failed to update meeting: ${error.message}`);
    }
  });

  // Update meeting status mutation
  const updateMeetingStatus = useMutation({
    mutationFn: async ({ meetingId, status }: { meetingId: string; status: Meeting['status'] }) => {
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('scheduled_meetings')
        .update({ status })
        .eq('id', meetingId)
        .eq('user_id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
    },
    onError: (error: any) => {
      console.error('Error updating meeting status:', error);
      toast.error(`Failed to update meeting: ${error.message}`);
    }
  });

  // Delete meeting mutation
  const deleteMeeting = useMutation({
    mutationFn: async (meetingId: string) => {
      if (!user) throw new Error('User not authenticated');

      // First delete participants
      await supabase
        .from('meeting_participants')
        .delete()
        .eq('meeting_id', meetingId);

      // Then delete meeting
      const { error } = await supabase
        .from('scheduled_meetings')
        .delete()
        .eq('id', meetingId)
        .eq('user_id', user.id);

      if (error) throw error;
      return meetingId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] });
      toast.success('Meeting deleted successfully');
    },
    onError: (error: any) => {
      console.error('Error deleting meeting:', error);
      toast.error(`Failed to delete meeting: ${error.message}`);
    }
  });

  // Use helper functions for meeting filtering
  const { getActiveMeetings, getUpcomingMeetings, getTodaysMeetings } = getMeetingHelpers(meetings);

  // Set up real-time subscription
  useEffect(() => {
    if (!user) return;

    console.log('Setting up real-time subscription for meetings');

    const channel = supabase
      .channel('meetings-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'scheduled_meetings',
          filter: `user_id=eq.${user.id}`
        },
        (payload) => {
          console.log('Real-time meeting update:', payload);
          queryClient.invalidateQueries({ queryKey: ['meetings'] });
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'meeting_participants'
        },
        (payload) => {
          console.log('Real-time participants update:', payload);
          queryClient.invalidateQueries({ queryKey: ['meetings'] });
        }
      )
      .subscribe();

    return () => {
      console.log('Cleaning up real-time subscription');
      supabase.removeChannel(channel);
    };
  }, [user?.id, queryClient]);

  return {
    meetings,
    meetingsLoading,
    error,
    activeMeetings: getActiveMeetings(),
    upcomingMeetings: getUpcomingMeetings(),
    todaysMeetings: getTodaysMeetings(),
    createMeeting: createMeeting.mutateAsync,
    isCreatingMeeting: createMeeting.isPending,
    updateMeeting: updateMeeting.mutateAsync,
    isUpdatingMeeting: updateMeeting.isPending,
    updateMeetingStatus: updateMeetingStatus.mutateAsync,
    isUpdatingMeetingStatus: updateMeetingStatus.isPending,
    deleteMeeting: deleteMeeting.mutateAsync,
    isDeletingMeeting: deleteMeeting.isPending
  };
};
