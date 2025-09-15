
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Monitor, 
  MonitorStop, 
  Settings, 
  MessageSquare, 
  PhoneOff 
} from 'lucide-react';
import DeviceSettings from './DeviceSettings';

interface MeetingControlsProps {
  isAudioEnabled: boolean;
  isVideoEnabled: boolean;
  isScreenSharing: boolean;
  onToggleAudio: () => void;
  onToggleVideo: () => void;
  onToggleScreenShare: () => void;
  onOpenSettings: () => void;
  onToggleChat: () => void;
  onEndMeeting: () => void;
}

const MeetingControls: React.FC<MeetingControlsProps> = ({
  isAudioEnabled,
  isVideoEnabled,
  isScreenSharing,
  onToggleAudio,
  onToggleVideo,
  onToggleScreenShare,
  onToggleChat,
  onEndMeeting
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const controlButtonClass = "h-12 w-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105";

  return (
    <>
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="bg-gray-800/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
          <div className="flex items-center gap-3">
            {/* Audio Control */}
            <Button
              onClick={onToggleAudio}
              className={`${controlButtonClass} ${
                isAudioEnabled 
                  ? 'bg-gray-600 hover:bg-gray-700 text-white' 
                  : 'bg-red-600 hover:bg-red-700 text-white'
              }`}
              size="sm"
            >
              {isAudioEnabled ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
            </Button>

            {/* Video Control */}
            <Button
              onClick={onToggleVideo}
              className={`${controlButtonClass} ${
                isVideoEnabled 
                  ? 'bg-gray-600 hover:bg-gray-700 text-white' 
                  : 'bg-red-600 hover:bg-red-700 text-white'
              }`}
              size="sm"
            >
              {isVideoEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
            </Button>

            {/* Screen Share Control */}
            <Button
              onClick={onToggleScreenShare}
              className={`${controlButtonClass} ${
                isScreenSharing 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
              size="sm"
            >
              {isScreenSharing ? <MonitorStop className="h-5 w-5" /> : <Monitor className="h-5 w-5" />}
            </Button>

            {/* Settings */}
            <Button
              onClick={() => setIsSettingsOpen(true)}
              className={`${controlButtonClass} bg-gray-600 hover:bg-gray-700 text-white`}
              size="sm"
            >
              <Settings className="h-5 w-5" />
            </Button>

            {/* Chat */}
            <Button
              onClick={onToggleChat}
              className={`${controlButtonClass} bg-gray-600 hover:bg-gray-700 text-white`}
              size="sm"
            >
              <MessageSquare className="h-5 w-5" />
            </Button>

            {/* End Meeting */}
            <Button
              onClick={onEndMeeting}
              className={`${controlButtonClass} bg-red-600 hover:bg-red-700 text-white`}
              size="sm"
            >
              <PhoneOff className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Device Settings Dialog */}
      <DeviceSettings 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </>
  );
};

export default MeetingControls;
