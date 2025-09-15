
import { useState, useEffect, useRef, useCallback } from 'react';
import { mediaService } from '@/services/webrtc/MediaService';

export const useVideoMeeting = () => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  
  // Force re-render counter
  const [renderTrigger, setRenderTrigger] = useState(0);
  const initializationRef = useRef(false);
  const streamCheckIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Stream synchronization helper
  const syncWithMediaService = useCallback(() => {
    console.log('🔄 Syncing with MediaService...');
    const serviceStream = mediaService.getCurrentStream();
    const serviceActive = mediaService.isStreamActive();
    
    console.log('📊 MediaService state:', {
      hasStream: !!serviceStream,
      isActive: serviceActive,
      streamId: serviceStream?.id,
      videoTracks: serviceStream?.getVideoTracks().length || 0,
      hookStreamId: localStream?.id
    });

    if (serviceStream && serviceActive && serviceStream !== localStream) {
      console.log('✅ Syncing MediaService stream to React state');
      setLocalStream(serviceStream);
      setCameraError(null);
      setRenderTrigger(prev => prev + 1);
      
      // Update video/audio states from actual track states
      const videoTracks = serviceStream.getVideoTracks();
      const audioTracks = serviceStream.getAudioTracks();
      if (videoTracks.length > 0) {
        setIsVideoEnabled(videoTracks[0].enabled);
      }
      if (audioTracks.length > 0) {
        setIsAudioEnabled(audioTracks[0].enabled);
      }
    } else if (!serviceStream && localStream) {
      console.log('🧹 Clearing React state - no MediaService stream');
      setLocalStream(null);
    }
  }, [localStream]);

  // Initialize camera on mount
  useEffect(() => {
    if (initializationRef.current) return;
    initializationRef.current = true;

    console.log('🎥 Initializing camera...');
    
    const initializeCamera = async () => {
      try {
        setCameraError(null);
        console.log('📹 Requesting camera access...');
        
        const stream = await mediaService.getLocalStream(
          { video: true, audio: true },
          false
        );
        
        console.log('✅ Camera initialized successfully:', {
          streamId: stream.id,
          active: stream.active,
          videoTracks: stream.getVideoTracks().length,
          audioTracks: stream.getAudioTracks().length
        });
        
        setLocalStream(stream);
        setCameraError(null);
        setRetryCount(0);
        setRenderTrigger(prev => prev + 1);
        
      } catch (error) {
        console.error('❌ Camera initialization failed:', error);
        setCameraError(error instanceof Error ? error.message : 'Failed to access camera');
        setLocalStream(null);
      }
    };

    initializeCamera();
  }, []);

  // Monitor stream health and auto-sync
  useEffect(() => {
    console.log('🔍 Setting up stream monitoring...');
    
    streamCheckIntervalRef.current = setInterval(() => {
      syncWithMediaService();
    }, 2000);

    return () => {
      if (streamCheckIntervalRef.current) {
        clearInterval(streamCheckIntervalRef.current);
      }
    };
  }, [syncWithMediaService]);

  const toggleVideo = useCallback(() => {
    console.log('📹 Toggling video...');
    const newState = mediaService.toggleVideo();
    setIsVideoEnabled(newState);
    
    // CRITICAL FIX: Force immediate sync and re-render
    setTimeout(() => {
      syncWithMediaService();
      setRenderTrigger(prev => prev + 1);
    }, 100);
    
    console.log('📹 Video toggled to:', newState);
    return newState;
  }, [syncWithMediaService]);

  const toggleAudio = useCallback(() => {
    console.log('🎤 Toggling audio...');
    const newState = mediaService.toggleAudio();
    setIsAudioEnabled(newState);
    
    // Force immediate sync and re-render
    setTimeout(() => {
      syncWithMediaService();
      setRenderTrigger(prev => prev + 1);
    }, 100);
    
    console.log('🎤 Audio toggled to:', newState);
    return newState;
  }, [syncWithMediaService]);

  const startScreenShare = useCallback(async () => {
    try {
      console.log('🖥️ Starting screen share...');
      const screen = await mediaService.startScreenShare();
      setScreenStream(screen);
      setIsScreenSharing(true);
      return screen;
    } catch (error) {
      console.error('❌ Screen share failed:', error);
      throw error;
    }
  }, []);

  const stopScreenShare = useCallback(async () => {
    console.log('🛑 Stopping screen share...');
    await mediaService.stopScreenShare();
    setScreenStream(null);
    setIsScreenSharing(false);
  }, []);

  const retryCamera = useCallback(async () => {
    console.log('🔄 Retrying camera access...');
    setRetryCount(prev => prev + 1);
    setCameraError(null);
    
    try {
      const stream = await mediaService.retryCamera();
      console.log('✅ Camera retry successful:', stream.id);
      
      setLocalStream(stream);
      setCameraError(null);
      setRenderTrigger(prev => prev + 1);
      
    } catch (error) {
      console.error('❌ Camera retry failed:', error);
      setCameraError(error instanceof Error ? error.message : 'Camera retry failed');
    }
  }, []);

  const leaveMeeting = useCallback(async () => {
    console.log('🚪 Leaving meeting - cleaning up streams...');
    
    // Clear intervals
    if (streamCheckIntervalRef.current) {
      clearInterval(streamCheckIntervalRef.current);
      streamCheckIntervalRef.current = null;
    }
    
    // CRITICAL FIX: Ensure MediaService cleanup stops camera
    mediaService.cleanup();
    
    // Clear states
    setLocalStream(null);
    setScreenStream(null);
    setIsScreenSharing(false);
    setCameraError(null);
    setRetryCount(0);
    
    initializationRef.current = false;
    
    console.log('✅ Meeting cleanup completed - camera should be stopped');
  }, []);

  // Debug current state
  useEffect(() => {
    console.log('🎬 useVideoMeeting state update:', {
      hasLocalStream: !!localStream,
      localStreamId: localStream?.id,
      localStreamActive: localStream?.active,
      hasScreenStream: !!screenStream,
      isVideoEnabled,
      isAudioEnabled,
      isScreenSharing,
      cameraError,
      retryCount,
      renderTrigger
    });
  }, [localStream, screenStream, isVideoEnabled, isAudioEnabled, isScreenSharing, cameraError, retryCount, renderTrigger]);

  return {
    localStream,
    screenStream,
    isVideoEnabled,
    isAudioEnabled,
    isScreenSharing,
    cameraError,
    retryCount,
    renderTrigger,
    toggleVideo,
    toggleAudio,
    startScreenShare,
    stopScreenShare,
    retryCamera,
    leaveMeeting,
    syncWithMediaService
  };
};
