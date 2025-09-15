
import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { mediaService } from '@/services/webrtc/MediaService';

interface MeetingRoom {
  id: string;
  meetingId: string;
  isActive: boolean;
}

export const useMeetingRoom = () => {
  const [isInMeeting, setIsInMeeting] = useState(false);
  const [currentRoom, setCurrentRoom] = useState<MeetingRoom | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'connected' | 'disconnected'>('idle');

  const createInstantMeeting = useCallback(async (meetingId: string): Promise<string> => {
    try {
      setConnectionStatus('connecting');
      console.log('🚀 Creating instant meeting room for:', meetingId);
      
      // Simulate room creation
      const roomId = `room_${meetingId}_${Date.now()}`;
      const room: MeetingRoom = {
        id: roomId,
        meetingId,
        isActive: true
      };
      
      setCurrentRoom(room);
      setIsInMeeting(true);
      setConnectionStatus('connected');
      
      console.log('✅ Meeting room created:', room);
      return roomId;
    } catch (error) {
      console.error('❌ Failed to create meeting room:', error);
      setConnectionStatus('disconnected');
      throw error;
    }
  }, []);

  const joinMeeting = useCallback(async (meetingId: string): Promise<void> => {
    try {
      setConnectionStatus('connecting');
      console.log('🔗 Joining meeting:', meetingId);
      
      const room: MeetingRoom = {
        id: `room_${meetingId}`,
        meetingId,
        isActive: true
      };
      
      setCurrentRoom(room);
      setIsInMeeting(true);
      setConnectionStatus('connected');
      
      console.log('✅ Joined meeting room:', room);
    } catch (error) {
      console.error('❌ Failed to join meeting:', error);
      setConnectionStatus('disconnected');
      throw error;
    }
  }, []);

  const leaveMeeting = useCallback(async (): Promise<void> => {
    try {
      console.log('🚪 Leaving meeting room - cleaning up camera...');
      
      // CRITICAL FIX: Properly cleanup MediaService to stop camera
      mediaService.cleanup();
      
      setCurrentRoom(null);
      setIsInMeeting(false);
      setConnectionStatus('idle');
      
      console.log('✅ Left meeting room and stopped camera');
    } catch (error) {
      console.error('❌ Failed to leave meeting:', error);
      throw error;
    }
  }, []);

  return {
    isInMeeting,
    currentRoom,
    connectionStatus,
    createInstantMeeting,
    joinMeeting,
    leaveMeeting
  };
};
