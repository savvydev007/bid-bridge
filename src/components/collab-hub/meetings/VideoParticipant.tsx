
import React, { useEffect } from 'react';
import { MicOff, VideoOff, User } from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  isLocal: boolean;
}

interface VideoParticipantProps {
  participant: Participant;
  videoRef?: React.RefObject<HTMLVideoElement>;
  isMuted: boolean;
  isVideoOff: boolean;
}

const VideoParticipant: React.FC<VideoParticipantProps> = ({
  participant,
  videoRef,
  isMuted,
  isVideoOff
}) => {
  useEffect(() => {
    // Auto-play video when stream is available
    if (videoRef?.current && videoRef.current.srcObject) {
      videoRef.current.play().catch(console.error);
    }
  }, [videoRef?.current?.srcObject]);

  return (
    <div className="relative w-full max-w-xs rounded-lg overflow-hidden bg-gray-800 aspect-video">
      {isVideoOff ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-700">
          <User className="h-16 w-16 text-gray-400" />
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={participant.isLocal} // Always mute local video to prevent feedback
          className="w-full h-full object-cover"
          style={{ transform: participant.isLocal ? 'scaleX(-1)' : 'none' }} // Mirror local video
        />
      )}

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
        <div className="flex items-center justify-between">
          <span className="text-white text-sm font-medium">
            {participant.name} {participant.isLocal && '(You)'}
          </span>
          <div className="flex items-center gap-1">
            {isMuted && <MicOff className="h-4 w-4 text-red-400" />}
            {isVideoOff && <VideoOff className="h-4 w-4 text-red-400" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoParticipant;
