import React from 'react';
import DraggableMeetingControls from './DraggableMeetingControls';
import DraggableFloatingVideo from './DraggableFloatingVideo';

interface MeetingLayoutProps {
  mainVideoRef: React.RefObject<HTMLVideoElement>;
  floatingCameraRef: React.RefObject<HTMLVideoElement>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  localStream: MediaStream | null;
  screenStream: MediaStream | null;
  isScreenSharing: boolean;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  backgroundBlurred: boolean;
  cameraError: string | null;
  renderTrigger: number;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
  onToggleScreenShare: () => void;
  onOpenSettings: () => void;
  onToggleChat: () => void;
  onEndMeeting: () => void;
  onRetryCamera: () => void;
}

const MeetingLayout: React.FC<MeetingLayoutProps> = ({
  mainVideoRef,
  floatingCameraRef,
  canvasRef,
  localStream,
  screenStream,
  isScreenSharing,
  isVideoEnabled,
  isAudioEnabled,
  backgroundBlurred,
  cameraError,
  renderTrigger,
  onToggleAudio,
  onToggleVideo,
  onToggleScreenShare,
  onToggleChat,
  onEndMeeting,
  onRetryCamera
}) => {
  // Set video source when stream changes
  React.useEffect(() => {
    console.log('🎥 MeetingLayout: Setting video sources', {
      hasLocalStream: !!localStream,
      hasScreenStream: !!screenStream,
      isScreenSharing,
      renderTrigger
    });

    if (mainVideoRef.current) {
      if (isScreenSharing && screenStream) {
        console.log('📺 Setting main video to screen stream');
        mainVideoRef.current.srcObject = screenStream;
      } else if (localStream) {
        console.log('📹 Setting main video to local stream');
        if (backgroundBlurred && canvasRef.current) {
          // Canvas handling for background blur would go here
          mainVideoRef.current.srcObject = localStream;
        } else {
          mainVideoRef.current.srcObject = localStream;
        }
      } else {
        console.log('❌ No stream available for main video');
        mainVideoRef.current.srcObject = null;
      }
    }

    // Set floating camera (only when screen sharing)
    if (floatingCameraRef.current) {
      if (isScreenSharing && localStream) {
        console.log('📹 Setting floating camera to local stream');
        floatingCameraRef.current.srcObject = localStream;
      } else {
        floatingCameraRef.current.srcObject = null;
      }
    }
  }, [localStream, screenStream, isScreenSharing, backgroundBlurred, renderTrigger]);

  return (
    <div className="relative w-full h-full bg-gray-900 overflow-hidden">
      {/* Main Video Display */}
      <div className="absolute inset-0 flex items-center justify-center">
        {cameraError ? (
          <div className="text-center text-white p-8">
            <div className="mb-4">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Camera Error</h3>
            <p className="text-gray-300 mb-4">{cameraError}</p>
            <button 
              onClick={onRetryCamera}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Retry Camera
            </button>
          </div>
        ) : !localStream && !screenStream ? (
          <div className="text-center text-white p-8">
            <div className="mb-4">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Connecting...</h3>
            <p className="text-gray-300">Setting up your camera and microphone</p>
          </div>
        ) : (
          <>
            {/* Background canvas for blur effect */}
            {backgroundBlurred && (
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ display: backgroundBlurred && !isScreenSharing ? 'block' : 'none' }}
              />
            )}
            
            {/* Main video element */}
            <video
              ref={mainVideoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover ${backgroundBlurred && !isScreenSharing ? 'hidden' : 'block'}`}
            />
          </>
        )}
      </div>

      {/* Draggable Floating Camera (when screen sharing) */}
      <DraggableFloatingVideo
        videoRef={floatingCameraRef}
        localStream={localStream}
        isVisible={isScreenSharing}
      />

      {/* Video Status Indicators */}
      {localStream && (
        <div className="absolute top-4 left-4 flex gap-2 z-10">
          {!isVideoEnabled && (
            <div className="bg-red-600/80 text-white px-3 py-1 rounded-full text-sm">
              Camera Off
            </div>
          )}
          {!isAudioEnabled && (
            <div className="bg-red-600/80 text-white px-3 py-1 rounded-full text-sm">
              Muted
            </div>
          )}
          {isScreenSharing && (
            <div className="bg-blue-600/80 text-white px-3 py-1 rounded-full text-sm">
              Sharing Screen
            </div>
          )}
        </div>
      )}

      {/* Draggable Meeting Controls */}
      <DraggableMeetingControls
        isAudioEnabled={isAudioEnabled}
        isVideoEnabled={isVideoEnabled}
        isScreenSharing={isScreenSharing}
        onToggleAudio={onToggleAudio}
        onToggleVideo={onToggleVideo}
        onToggleScreenShare={onToggleScreenShare}
        onOpenSettings={() => {}} // Settings handled within DraggableMeetingControls
        onToggleChat={onToggleChat}
        onEndMeeting={onEndMeeting}
      />
    </div>
  );
};

export default MeetingLayout;
