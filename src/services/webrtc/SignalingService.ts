
import { supabase } from '@/integrations/supabase/client';
import { RealtimeChannel } from '@supabase/supabase-js';

export interface SignalingMessage {
  type: 'offer' | 'answer' | 'ice-candidate' | 'user-joined' | 'user-left';
  fromUserId: string;
  toUserId?: string;
  data?: any;
}

export class SignalingService {
  private channel: RealtimeChannel | null = null;
  private roomId: string | null = null;
  private userId: string | null = null;
  private messageHandlers: Map<string, (message: SignalingMessage) => void> = new Map();

  async joinRoom(roomId: string, userId: string): Promise<void> {
    this.roomId = roomId;
    this.userId = userId;

    // Create a realtime channel for the meeting room
    this.channel = supabase.channel(`meeting_${roomId}`, {
      config: {
        presence: {
          key: userId,
        },
      },
    });

    // Listen for signaling messages
    this.channel.on('broadcast', { event: 'signaling' }, (payload) => {
      const message = payload.payload as SignalingMessage;
      
      // Only process messages meant for this user or broadcast messages
      if (!message.toUserId || message.toUserId === this.userId) {
        const handler = this.messageHandlers.get(message.type);
        handler?.(message);
      }
    });

    // Track presence
    this.channel.on('presence', { event: 'sync' }, () => {
      const state = this.channel?.presenceState();
      console.log('Participants in room:', Object.keys(state || {}));
    });

    this.channel.on('presence', { event: 'join' }, ({ key, newPresences }) => {
      console.log('User joined:', key);
      const handler = this.messageHandlers.get('user-joined');
      handler?.({ type: 'user-joined', fromUserId: key, data: newPresences });
    });

    this.channel.on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
      console.log('User left:', key);
      const handler = this.messageHandlers.get('user-left');
      handler?.({ type: 'user-left', fromUserId: key, data: leftPresences });
    });

    // Subscribe to the channel
    await this.channel.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        // Track this user's presence
        await this.channel?.track({
          userId,
          online_at: new Date().toISOString(),
        });
      }
    });
  }

  async sendSignalingMessage(message: Omit<SignalingMessage, 'fromUserId'>): Promise<void> {
    if (!this.channel || !this.userId) {
      throw new Error('Not connected to signaling server');
    }

    await this.channel.send({
      type: 'broadcast',
      event: 'signaling',
      payload: {
        ...message,
        fromUserId: this.userId,
      },
    });
  }

  onMessage(type: SignalingMessage['type'], handler: (message: SignalingMessage) => void): void {
    this.messageHandlers.set(type, handler);
  }

  async leaveRoom(): Promise<void> {
    if (this.channel) {
      await this.channel.unsubscribe();
      this.channel = null;
    }
    this.roomId = null;
    this.userId = null;
    this.messageHandlers.clear();
  }
}

export const signalingService = new SignalingService();
