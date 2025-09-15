
import React, { useEffect, useRef, useState } from 'react';
import { useVideoMeeting } from '@/hooks/meetings/useVideoMeeting';
import DeviceSettingsPanel from './DeviceSettingsPanel';
import ChatPanel from './ChatPanel';
import MeetingLayout from './components/MeetingLayout';

interface EnhancedActiveMeetingProps {
  meetingId: string;
  roomId: string;
  onEndMeeting: () => void;
}

const EnhancedActiveMeeting: React.FC<EnhancedActiveMeetingProps> = ({
  meetingId,
  roomId,
  onEndMeeting
}) => {
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const floatingCameraRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [showSettings, setShowSettings] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [backgroundBlurred, setBackgroundBlurred] = useState(false);

  const {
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
    leaveMeeting,
    retryCamera,
    syncWithMediaService
  } = useVideoMeeting();

  // CRITICAL: Cleanup when component unmounts
  useEffect(() => {
    return () => {
      console.log('🧹 EnhancedActiveMeeting: Component unmounting, cleaning up...');
      
      // Clear video elements immediately
      if (mainVideoRef.current) {
        mainVideoRef.current.srcObject = null;
        mainVideoRef.current.pause();
      }
      if (floatingCameraRef.current) {
        floatingCameraRef.current.srcObject = null;
        floatingCameraRef.current.pause();
      }
      
      // Force cleanup of video meeting resources
      leaveMeeting();
    };
  }, [leaveMeeting]);

  // Debug current meeting state
  useEffect(() => {
    console.log('🎬 EnhancedActiveMeeting state update:', { 
      hasLocalStream: !!localStream, 
      localStreamId: localStream?.id,
      hasScreenStream: !!screenStream, 
      isScreenSharing,
      isVideoEnabled,
      isAudioEnabled,
      cameraError,
      retryCount,
      renderTrigger
    });
  }, [localStream, screenStream, isScreenSharing, isVideoEnabled, isAudioEnabled, cameraError, retryCount, renderTrigger]);

  // Force sync with MediaService if stream seems missing
  useEffect(() => {
    if (!localStream && !cameraError) {
      console.log('🔄 No local stream detected, forcing sync with MediaService...');
      const timer = setTimeout(() => {
        syncWithMediaService();
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [localStream, cameraError, syncWithMediaService]);

  // Background blur effect
  useEffect(() => {
    if (!backgroundBlurred || !localStream || !canvasRef.current || !mainVideoRef.current || isScreenSharing) {
      return;
    }

    const canvas = canvasRef.current;
    const video = mainVideoRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    let animationId: number;

    const applyBlur = () => {
      if (video.videoWidth && video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Apply blur effect to background
        ctx.filter = 'blur(10px)';
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        ctx.filter = 'none';
        
        // Draw focused center area (simplified background blur simulation)
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(canvas.width, canvas.height) / 3;
        
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(video, 
          centerX - radius, centerY - radius, radius * 2, radius * 2,
          centerX - radius, centerY - radius, radius * 2, radius * 2
        );
        ctx.globalCompositeOperation = 'source-over';
      }
      animationId = requestAnimationFrame(applyBlur);
    };

    applyBlur();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [backgroundBlurred, localStream, isScreenSharing]);

  const handleToggleScreenShare = async () => {
    try {
      if (isScreenSharing) {
        await stopScreenShare();
      } else {
        await startScreenShare();
      }
    } catch (error) {
      console.error('❌ Failed to toggle screen share:', error);
    }
  };

  const handleEndMeeting = async () => {
    try {
      console.log('🔚 Ending meeting and cleaning up...');
      
      // Clear video elements BEFORE cleanup
      if (mainVideoRef.current) {
        mainVideoRef.current.srcObject = null;
        mainVideoRef.current.pause();
      }
      if (floatingCameraRef.current) {
        floatingCameraRef.current.srcObject = null;
        floatingCameraRef.current.pause();
      }
      
      // Close settings panel if open
      setShowSettings(false);
      
      await leaveMeeting();
      onEndMeeting();
    } catch (error) {
      console.error('❌ Failed to end meeting:', error);
      // Still call onEndMeeting and clear videos even on error
      if (mainVideoRef.current) {
        mainVideoRef.current.srcObject = null;
        mainVideoRef.current.pause();
      }
      if (floatingCameraRef.current) {
        floatingCameraRef.current.srcObject = null;
        floatingCameraRef.current.pause();
      }
      onEndMeeting();
    }
  };

  const handleToggleBackgroundBlur = () => {
    setBackgroundBlurred(!backgroundBlurred);
  };

  const handleRetryCamera = () => {
    console.log('🔄 Manual camera retry triggered');
    retryCamera();
  };

  return (
    <div className="flex w-full h-screen">
      {/* Main Video Area - adjusts width based on chat state */}
      <div className={`relative transition-all duration-300 ${showChat ? 'w-[calc(100%-320px)]' : 'w-full'}`}>
        <MeetingLayout
          mainVideoRef={mainVideoRef}
          floatingCameraRef={floatingCameraRef}
          canvasRef={canvasRef}
          localStream={localStream}
          screenStream={screenStream}
          isScreenSharing={isScreenSharing}
          isVideoEnabled={isVideoEnabled}
          isAudioEnabled={isAudioEnabled}
          backgroundBlurred={backgroundBlurred}
          cameraError={cameraError}
          renderTrigger={renderTrigger}
          onToggleAudio={toggleAudio}
          onToggleVideo={toggleVideo}
          onToggleScreenShare={handleToggleScreenShare}
          onOpenSettings={() => setShowSettings(true)}
          onToggleChat={() => setShowChat(!showChat)}
          onEndMeeting={handleEndMeeting}
          onRetryCamera={handleRetryCamera}
        />
      </div>

      {/* Chat Panel - slides in from the right */}
      {showChat && (
        <div className="w-80 h-full bg-gray-800 border-l border-gray-700 flex-shrink-0 transition-all duration-300">
          <ChatPanel
            meetingId={meetingId}
            onClose={() => setShowChat(false)}
          />
        </div>
      )}

      {/* Device Settings Modal */}
      <DeviceSettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        backgroundBlurred={backgroundBlurred}
        onToggleBackgroundBlur={handleToggleBackgroundBlur}
      />
    </div>
  );
};

export default EnhancedActiveMeeting;
