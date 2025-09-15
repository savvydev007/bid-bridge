
import { supabase } from '@/integrations/supabase/client';
import { webRTCService } from './webrtc/WebRTCService';
import { signalingService, SignalingMessage } from './webrtc/SignalingService';

export interface VideoMeetingRoom {
  id: string;
  meetingId: string;
  roomUrl: string;
  hostId: string;
  isActive: boolean;
  participantCount: number;
  isRecording: boolean;
}

export interface MeetingParticipant {
  id: string;
  name: string;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isHost: boolean;
  joinedAt: Date;
}

class VideoMeetingService {
  private currentRoom: VideoMeetingRoom | null = null;
  private participants: MeetingParticipant[] = [];
  private isHost: boolean = false;
  private currentUserId: string | null = null;

  async createMeetingRoom(meetingId: string, hostId: string): Promise<VideoMeetingRoom> {
    const roomId = `room_${meetingId}_${Date.now()}`;
    const roomUrl = `${window.location.origin}/meeting/${roomId}`;

    console.log('Creating meeting room:', { roomId, meetingId, hostId });

    // Insert meeting room into database
    const { data, error } = await supabase
      .from('meeting_rooms')
      .insert({
        id: roomId,
        meeting_id: meetingId,
        room_url: roomUrl,
        host_id: hostId,
        is_active: true,
        participant_count: 1,
        is_recording: false
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating meeting room:', error);
      throw new Error('Failed to create meeting room');
    }

    this.currentRoom = {
      id: data.id,
      meetingId: data.meeting_id,
      roomUrl: data.room_url,
      hostId: data.host_id,
      isActive: data.is_active,
      participantCount: data.participant_count,
      isRecording: data.is_recording
    };

    this.isHost = true;
    this.currentUserId = hostId;

    // Initialize WebRTC and signaling
    await this.initializeWebRTC();
    await signalingService.joinRoom(roomId, hostId);

    return this.currentRoom;
  }

  async joinMeetingRoom(roomId: string, userId: string, userName: string): Promise<void> {
    console.log('Joining meeting room:', { roomId, userId, userName });

    // Get room details
    const { data: roomData, error: roomError } = await supabase
      .from('meeting_rooms')
      .select('*')
      .eq('id', roomId)
      .single();

    if (roomError || !roomData) {
      throw new Error('Meeting room not found');
    }

    this.currentRoom = {
      id: roomData.id,
      meetingId: roomData.meeting_id,
      roomUrl: roomData.room_url,
      hostId: roomData.host_id,
      isActive: roomData.is_active,
      participantCount: roomData.participant_count,
      isRecording: roomData.is_recording
    };

    this.isHost = roomData.host_id === userId;
    this.currentUserId = userId;

    // Add participant to room
    await supabase
      .from('meeting_room_participants')
      .insert({
        room_id: roomId,
        participant_id: userId,
        participant_name: userName,
        is_video_enabled: true,
        is_audio_enabled: true
      });

    // Initialize WebRTC and signaling
    await this.initializeWebRTC();
    await signalingService.joinRoom(roomId, userId);
  }

  private async initializeWebRTC(): Promise<void> {
    try {
      // Initialize local media stream
      const localStream = await webRTCService.initializeLocalStream({
        video: true,
        audio: true
      });

      console.log('Local stream initialized:', localStream);

      // Set up signaling message handlers
      this.setupSignalingHandlers();

    } catch (error) {
      console.error('Error initializing WebRTC:', error);
      // Create a placeholder stream if camera/mic access fails
      throw error;
    }
  }

  private setupSignalingHandlers(): void {
    // Handle new users joining
    signalingService.onMessage('user-joined', async (message) => {
      if (message.fromUserId !== this.currentUserId) {
        console.log('User joined, creating peer connection:', message.fromUserId);
        
        // Create peer connection for new user
        await webRTCService.createPeerConnection(message.fromUserId);
        
        // If we're the host, initiate the call
        if (this.isHost) {
          const offer = await webRTCService.createOffer(message.fromUserId);
          await signalingService.sendSignalingMessage({
            type: 'offer',
            toUserId: message.fromUserId,
            data: offer
          });
        }
      }
    });

    // Handle offers
    signalingService.onMessage('offer', async (message) => {
      console.log('Received offer from:', message.fromUserId);
      
      await webRTCService.createPeerConnection(message.fromUserId);
      const answer = await webRTCService.createAnswer(message.fromUserId, message.data);
      
      await signalingService.sendSignalingMessage({
        type: 'answer',
        toUserId: message.fromUserId,
        data: answer
      });
    });

    // Handle answers
    signalingService.onMessage('answer', async (message) => {
      console.log('Received answer from:', message.fromUserId);
      await webRTCService.handleAnswer(message.fromUserId, message.data);
    });

    // Handle users leaving
    signalingService.onMessage('user-left', (message) => {
      console.log('User left:', message.fromUserId);
      webRTCService.removePeer(message.fromUserId);
    });

    // Handle remote streams
    webRTCService.onRemoteStream((participantId, stream) => {
      console.log('Received remote stream from:', participantId);
      // The UI will handle displaying the remote stream
    });
  }

  async toggleVideo(): Promise<boolean> {
    return await webRTCService.toggleVideo();
  }

  async toggleAudio(): Promise<boolean> {
    return await webRTCService.toggleAudio();
  }

  async startRecording(): Promise<void> {
    if (!this.currentRoom) return;

    await supabase
      .from('meeting_rooms')
      .update({ is_recording: true })
      .eq('id', this.currentRoom.id);

    this.currentRoom.isRecording = true;
  }

  async stopRecording(): Promise<void> {
    if (!this.currentRoom) return;

    await supabase
      .from('meeting_rooms')
      .update({ is_recording: false })
      .eq('id', this.currentRoom.id);

    this.currentRoom.isRecording = false;
  }

  async leaveMeeting(): Promise<void> {
    console.log('Leaving meeting...');

    // Clean up WebRTC
    webRTCService.cleanup();

    // Leave signaling room
    await signalingService.leaveRoom();

    // Update room status if we're the host
    if (this.currentRoom && this.isHost) {
      await supabase
        .from('meeting_rooms')
        .update({ is_active: false })
        .eq('id', this.currentRoom.id);
    }

    // Remove from participants
    if (this.currentRoom && this.currentUserId) {
      await supabase
        .from('meeting_room_participants')
        .update({ left_at: new Date().toISOString() })
        .eq('room_id', this.currentRoom.id)
        .eq('participant_id', this.currentUserId);
    }

    this.currentRoom = null;
    this.participants = [];
    this.isHost = false;
    this.currentUserId = null;
  }

  getCurrentRoom(): VideoMeetingRoom | null {
    return this.currentRoom;
  }

  getLocalStream(): MediaStream | null {
    return webRTCService.getLocalStream();
  }

  getRemoteStream(participantId: string): MediaStream | null {
    return webRTCService.getRemoteStream(participantId);
  }

  getParticipants(): MeetingParticipant[] {
    return this.participants;
  }

  isCurrentUserHost(): boolean {
    return this.isHost;
  }
}

export const videoMeetingService = new VideoMeetingService();
