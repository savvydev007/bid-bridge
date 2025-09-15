
import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { RefreshCw, Camera } from 'lucide-react';

interface VideoDisplayProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  isScreenSharing: boolean;
  isVideoEnabled: boolean;
  backgroundBlurred: boolean;
  canvasRef?: React.RefObject<HTMLCanvasElement>;
  stream?: MediaStream | null;
  cameraError?: string | null;
  onRetryCamera?: () => void;
  renderTrigger?: number; // Add this to force re-evaluation
}

const VideoDisplay: React.FC<VideoDisplayProps> = ({
  videoRef,
  isScreenSharing,
  isVideoEnabled,
  backgroundBlurred,
  canvasRef,
  stream,
  cameraError,
  onRetryCamera,
  renderTrigger = 0
}) => {
  const assignmentAttemptRef = useRef(0);
  const lastStreamIdRef = useRef<string | null>(null);

  // Primary stream assignment with comprehensive logging and validation
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) {
      console.log('❌ VideoDisplay: No video element available');
      return;
    }

    assignmentAttemptRef.current++;
    const attemptId = assignmentAttemptRef.current;
    const streamId = stream?.id || 'null';

    console.log(`🎬 VideoDisplay assignment attempt #${attemptId}:`, {
      hasStream: !!stream,
      streamId,
      isActive: stream?.active,
      videoTracks: stream?.getVideoTracks().length || 0,
      audioTracks: stream?.getAudioTracks().length || 0,
      isScreenSharing,
      isVideoEnabled,
      lastStreamId: lastStreamIdRef.current,
      renderTrigger
    });

    // Check if this is the same stream we already assigned
    if (stream && lastStreamIdRef.current === streamId && videoElement.srcObject === stream) {
      console.log(`⏭️ Stream already assigned (${streamId}), skipping`);
      return;
    }

    // Clear video if no valid stream
    if (!stream || !stream.active) {
      console.log(`🧹 Clearing video element - no valid stream (attempt #${attemptId})`);
      if (videoElement.srcObject) {
        videoElement.srcObject = null;
        videoElement.pause();
      }
      lastStreamIdRef.current = null;
      return;
    }

    // Validate stream has video tracks
    const videoTracks = stream.getVideoTracks();
    if (videoTracks.length === 0) {
      console.log(`⚠️ Stream has no video tracks (attempt #${attemptId})`);
      return;
    }

    // Check video track state
    const videoTrack = videoTracks[0];
    if (videoTrack.readyState !== 'live') {
      console.log(`⚠️ Video track not live - readyState: ${videoTrack.readyState} (attempt #${attemptId})`);
      return;
    }

    // All validations passed - assign stream
    console.log(`✅ Assigning valid live stream to video element (attempt #${attemptId}):`, {
      streamId,
      trackReadyState: videoTrack.readyState,
      trackEnabled: videoTrack.enabled
    });

    try {
      videoElement.srcObject = stream;
      lastStreamIdRef.current = streamId;
      
      // Force play with better error handling
      const playPromise = videoElement.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log(`▶️ Video playing successfully (attempt #${attemptId})`);
          })
          .catch(err => {
            console.warn(`⚠️ Play failed on attempt #${attemptId}:`, err);
            // Retry play after brief delay
            setTimeout(() => {
              if (videoElement.srcObject === stream) {
                videoElement.play().catch(e => 
                  console.warn('Second play attempt failed:', e)
                );
              }
            }, 200);
          });
      }
    } catch (error) {
      console.error(`❌ Failed to assign stream (attempt #${attemptId}):`, error);
    }
  }, [stream, videoRef, isScreenSharing, renderTrigger]);

  // Enhanced video element event handling
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleLoadedMetadata = () => {
      console.log('🎬 VideoDisplay: Video metadata loaded, auto-playing...');
      videoElement.play().catch(err => {
        console.warn('⚠️ VideoDisplay: Auto-play failed:', err);
      });
    };

    const handleError = (e: Event) => {
      console.error('❌ VideoDisplay: Video error event:', e);
    };

    const handleLoadStart = () => {
      console.log('📡 VideoDisplay: Video load started');
    };

    const handleCanPlay = () => {
      console.log('✅ VideoDisplay: Video can play');
    };

    // Add event listeners
    videoElement.addEventListener('loadedmetadata', handleLoadedMetadata);
    videoElement.addEventListener('error', handleError);
    videoElement.addEventListener('loadstart', handleLoadStart);
    videoElement.addEventListener('canplay', handleCanPlay);

    return () => {
      videoElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
      videoElement.removeEventListener('error', handleError);
      videoElement.removeEventListener('loadstart', handleLoadStart);
      videoElement.removeEventListener('canplay', handleCanPlay);
    };
  }, [videoRef]);

  // Determine what to show based on stream and error state
  const hasValidStream = stream && stream.active && stream.getVideoTracks().length > 0;
  const showVideo = hasValidStream && isVideoEnabled;
  const showError = !!cameraError;
  const showFallback = !showVideo && !showError;

  console.log('🎯 VideoDisplay render decision:', {
    hasValidStream,
    showVideo,
    showError,
    showFallback,
    streamId: stream?.id,
    isVideoEnabled
  });

  return (
    <div className="relative w-full h-full bg-gray-900 rounded-lg overflow-hidden">
      {showError && (
        <div className="flex flex-col items-center justify-center w-full h-full bg-gray-800 text-center p-8">
          <Camera className="h-16 w-16 text-red-400 mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">Camera Not Detected</h3>
          <p className="text-gray-300 mb-4 max-w-md">{cameraError}</p>
          {onRetryCamera && (
            <Button
              onClick={onRetryCamera}
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-gray-900"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry Camera
            </Button>
          )}
        </div>
      )}

      {showFallback && !showError && (
        <div className="flex items-center justify-center w-full h-full bg-gray-700">
          <div className="text-center">
            <div className="w-20 h-20 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-semibold text-white">You</span>
            </div>
            <p className="text-gray-300">Camera not active</p>
            {onRetryCamera && (
              <Button
                onClick={onRetryCamera}
                variant="outline"
                size="sm"
                className="mt-3 text-white border-white hover:bg-white hover:text-gray-900"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
            )}
          </div>
        </div>
      )}

      {showVideo && (
        <>
          {backgroundBlurred && canvasRef && !isScreenSharing ? (
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover"
              style={{ transform: 'scaleX(-1)', zIndex: 1 }}
            />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              controls={false}
              className="w-full h-full object-cover"
              style={{ 
                transform: isScreenSharing ? 'none' : 'scaleX(-1)',
                zIndex: 1,
                backgroundColor: 'transparent'
              }}
              onLoadedData={() => console.log('📹 Video data loaded successfully')}
              onPlay={() => console.log('▶️ Video started playing')}
              onError={(e) => console.error('❌ Video element error:', e)}
            />
          )}
        </>
      )}
    </div>
  );
};

export default VideoDisplay;
