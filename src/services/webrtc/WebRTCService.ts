
export interface WebRTCConfig {
  iceServers: RTCIceServer[];
}

export interface PeerConnectionData {
  connection: RTCPeerConnection;
  remoteStream?: MediaStream;
  dataChannel?: RTCDataChannel;
}

export class WebRTCService {
  private localStream: MediaStream | null = null;
  private peerConnections: Map<string, PeerConnectionData> = new Map();
  private configuration: RTCConfiguration;
  private onRemoteStreamCallback?: (participantId: string, stream: MediaStream) => void;
  private onParticipantLeftCallback?: (participantId: string) => void;

  constructor(config?: WebRTCConfig) {
    this.configuration = {
      iceServers: config?.iceServers || [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
      ]
    };
  }

  async initializeLocalStream(constraints: MediaStreamConstraints = { video: true, audio: true }): Promise<MediaStream> {
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia(constraints);
      return this.localStream;
    } catch (error) {
      console.error('Error accessing media devices:', error);
      throw new Error('Could not access camera/microphone');
    }
  }

  async createPeerConnection(participantId: string): Promise<RTCPeerConnection> {
    const connection = new RTCPeerConnection(this.configuration);
    
    // Add local stream tracks to the connection
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => {
        connection.addTrack(track, this.localStream!);
      });
    }

    // Handle remote stream
    connection.ontrack = (event) => {
      const [remoteStream] = event.streams;
      const peerData = this.peerConnections.get(participantId);
      if (peerData) {
        peerData.remoteStream = remoteStream;
        this.onRemoteStreamCallback?.(participantId, remoteStream);
      }
    };

    // Handle ICE candidates
    connection.onicecandidate = (event) => {
      if (event.candidate) {
        // In a real implementation, you would send this to the remote peer
        // For now, we'll simulate it
        console.log('ICE candidate:', event.candidate);
      }
    };

    // Store the connection
    this.peerConnections.set(participantId, { connection });
    
    return connection;
  }

  async createOffer(participantId: string): Promise<RTCSessionDescriptionInit> {
    const peerData = this.peerConnections.get(participantId);
    if (!peerData) {
      throw new Error('No peer connection found');
    }

    const offer = await peerData.connection.createOffer();
    await peerData.connection.setLocalDescription(offer);
    return offer;
  }

  async createAnswer(participantId: string, offer: RTCSessionDescriptionInit): Promise<RTCSessionDescriptionInit> {
    const peerData = this.peerConnections.get(participantId);
    if (!peerData) {
      throw new Error('No peer connection found');
    }

    await peerData.connection.setRemoteDescription(offer);
    const answer = await peerData.connection.createAnswer();
    await peerData.connection.setLocalDescription(answer);
    return answer;
  }

  async handleAnswer(participantId: string, answer: RTCSessionDescriptionInit): Promise<void> {
    const peerData = this.peerConnections.get(participantId);
    if (!peerData) {
      throw new Error('No peer connection found');
    }

    await peerData.connection.setRemoteDescription(answer);
  }

  async toggleVideo(): Promise<boolean> {
    if (!this.localStream) return false;
    
    const videoTracks = this.localStream.getVideoTracks();
    videoTracks.forEach(track => {
      track.enabled = !track.enabled;
    });
    
    return videoTracks[0]?.enabled || false;
  }

  async toggleAudio(): Promise<boolean> {
    if (!this.localStream) return false;
    
    const audioTracks = this.localStream.getAudioTracks();
    audioTracks.forEach(track => {
      track.enabled = !track.enabled;
    });
    
    return audioTracks[0]?.enabled || false;
  }

  getLocalStream(): MediaStream | null {
    return this.localStream;
  }

  getRemoteStream(participantId: string): MediaStream | null {
    return this.peerConnections.get(participantId)?.remoteStream || null;
  }

  removePeer(participantId: string): void {
    const peerData = this.peerConnections.get(participantId);
    if (peerData) {
      peerData.connection.close();
      this.peerConnections.delete(participantId);
      this.onParticipantLeftCallback?.(participantId);
    }
  }

  cleanup(): void {
    // Stop local stream
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
    }

    // Close all peer connections
    this.peerConnections.forEach(peerData => {
      peerData.connection.close();
    });
    this.peerConnections.clear();
  }

  onRemoteStream(callback: (participantId: string, stream: MediaStream) => void): void {
    this.onRemoteStreamCallback = callback;
  }

  onParticipantLeft(callback: (participantId: string) => void): void {
    this.onParticipantLeftCallback = callback;
  }
}

export const webRTCService = new WebRTCService();
