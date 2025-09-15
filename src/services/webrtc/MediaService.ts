
export class MediaService {
  private localStream: MediaStream | null = null;
  private screenStream: MediaStream | null = null;
  private isScreenSharing: boolean = false;

  async getLocalStream(constraints: MediaStreamConstraints = { video: true, audio: true }, forceNew: boolean = false): Promise<MediaStream> {
    try {
      // If we already have a stream and not forcing new, return it
      if (this.localStream && !forceNew && this.localStream.active) {
        console.log('📹 MediaService: Returning existing active stream:', {
          id: this.localStream.id,
          active: this.localStream.active,
          videoTracks: this.localStream.getVideoTracks().length,
          audioTracks: this.localStream.getAudioTracks().length
        });
        return this.localStream;
      }

      // Clean up any existing stream before creating new one
      if (this.localStream) {
        console.log('🧹 MediaService: Cleaning up existing stream before creating new one');
        this.localStream.getTracks().forEach(track => track.stop());
        this.localStream = null;
      }

      console.log('🎥 MediaService: Requesting new media stream with constraints:', constraints);
      this.localStream = await navigator.mediaDevices.getUserMedia(constraints);
      
      console.log('✅ MediaService: New media stream obtained:', {
        id: this.localStream.id,
        active: this.localStream.active,
        videoTracks: this.localStream.getVideoTracks().length,
        audioTracks: this.localStream.getAudioTracks().length,
        videoTrackStates: this.localStream.getVideoTracks().map(t => ({
          id: t.id,
          kind: t.kind,
          enabled: t.enabled,
          readyState: t.readyState,
          label: t.label
        }))
      });
      
      return this.localStream;
    } catch (error) {
      console.error('❌ MediaService: Error accessing media devices:', error);
      
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError') {
          throw new Error('Camera and microphone access denied. Please allow permissions and try again.');
        } else if (error.name === 'NotFoundError') {
          throw new Error('No camera or microphone found. Please connect a device and try again.');
        } else if (error.name === 'NotReadableError') {
          throw new Error('Camera or microphone is already in use by another application.');
        } else if (error.name === 'OverconstrainedError') {
          throw new Error('Camera constraints could not be satisfied. Try different settings.');
        }
      }
      throw new Error('Failed to access camera and microphone');
    }
  }

  async retryCamera(): Promise<MediaStream> {
    console.log('🔄 MediaService: Retrying camera access...');
    return this.getLocalStream({ video: true, audio: true }, true);
  }

  async startScreenShare(): Promise<MediaStream> {
    try {
      if (!navigator.mediaDevices.getDisplayMedia) {
        throw new Error('Screen sharing is not supported in this browser');
      }

      this.screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });

      this.isScreenSharing = true;
      console.log('🖥️ MediaService: Screen sharing started:', this.screenStream.id);
      return this.screenStream;
    } catch (error) {
      console.error('❌ MediaService: Error starting screen share:', error);
      throw new Error('Failed to start screen sharing');
    }
  }

  async stopScreenShare(): Promise<void> {
    if (this.screenStream) {
      console.log('🛑 MediaService: Stopping screen share');
      this.screenStream.getTracks().forEach(track => track.stop());
      this.screenStream = null;
      this.isScreenSharing = false;
    }
  }

  toggleVideo(): boolean {
    if (!this.localStream) {
      console.warn('⚠️ MediaService: No local stream available for video toggle');
      return false;
    }
    
    const videoTracks = this.localStream.getVideoTracks();
    if (videoTracks.length > 0) {
      videoTracks[0].enabled = !videoTracks[0].enabled;
      console.log('📹 MediaService: Video toggled to:', videoTracks[0].enabled);
      return videoTracks[0].enabled;
    }
    return false;
  }

  toggleAudio(): boolean {
    if (!this.localStream) {
      console.warn('⚠️ MediaService: No local stream available for audio toggle');
      return false;
    }
    
    const audioTracks = this.localStream.getAudioTracks();
    if (audioTracks.length > 0) {
      audioTracks[0].enabled = !audioTracks[0].enabled;
      console.log('🎤 MediaService: Audio toggled to:', audioTracks[0].enabled);
      return audioTracks[0].enabled;
    }
    return false;
  }

  getScreenSharingState(): boolean {
    return this.isScreenSharing;
  }

  getCurrentStream(): MediaStream | null {
    console.log('📊 MediaService: Current stream query:', {
      hasStream: !!this.localStream,
      streamId: this.localStream?.id,
      isActive: this.localStream?.active,
      videoTracks: this.localStream?.getVideoTracks().length || 0,
      audioTracks: this.localStream?.getAudioTracks().length || 0
    });
    return this.localStream;
  }

  isStreamActive(): boolean {
    const isActive = this.localStream ? this.localStream.active : false;
    console.log('🔍 MediaService: Stream active check:', isActive);
    return isActive;
  }

  cleanup(): void {
    console.log('🧹 MediaService: Cleanup started');
    
    if (this.localStream) {
      console.log('🛑 MediaService: Stopping local stream tracks');
      this.localStream.getTracks().forEach(track => {
        console.log(`Stopping ${track.kind} track:`, track.label);
        track.stop();
      });
      this.localStream = null;
    }
    
    if (this.screenStream) {
      console.log('🛑 MediaService: Stopping screen stream tracks');
      this.screenStream.getTracks().forEach(track => track.stop());
      this.screenStream = null;
    }
    
    this.isScreenSharing = false;
    console.log('✅ MediaService: Cleanup completed');
  }
}

export const mediaService = new MediaService();
