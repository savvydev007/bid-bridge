
import React, { useState, useRef, useEffect } from 'react';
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
  PhoneOff,
  Move
} from 'lucide-react';
import DeviceSettings from './DeviceSettings';

interface DraggableMeetingControlsProps {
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

const DraggableMeetingControls: React.FC<DraggableMeetingControlsProps> = ({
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
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const controlsRef = useRef<HTMLDivElement>(null);

  // Initialize position to center bottom
  useEffect(() => {
    if (!isInitialized && controlsRef.current) {
      const rect = controlsRef.current.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      setPosition({
        x: (windowWidth - rect.width) / 2,
        y: windowHeight - rect.height - 24 // 24px from bottom
      });
      setIsInitialized(true);
    }
  }, [isInitialized]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left mouse button
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;

    // Keep controls within viewport bounds
    const rect = controlsRef.current?.getBoundingClientRect();
    if (rect) {
      const maxX = window.innerWidth - rect.width;
      const maxY = window.innerHeight - rect.height;
      
      setPosition({
        x: Math.max(0, Math.min(maxX, newX)),
        y: Math.max(0, Math.min(maxY, newY))
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  const controlButtonClass = "h-12 w-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105";

  // Create the style object with proper conditional logic
  const containerStyle = isInitialized 
    ? {
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'none',
        bottom: 'auto'
      }
    : {
        left: '50%',
        top: 'auto',
        transform: 'translate(-50%, calc(-100% - 24px))',
        bottom: '24px'
      };

  return (
    <>
      <div 
        ref={controlsRef}
        className={`fixed z-20 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={containerStyle}
        onMouseDown={handleMouseDown}
      >
        <div className="bg-gray-800/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-gray-700/50">
          <div className="flex items-center gap-3">
            {/* Drag Handle */}
            <div className="text-gray-400 hover:text-gray-300 cursor-grab active:cursor-grabbing">
              <Move className="h-4 w-4" />
            </div>

            {/* Audio Control */}
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onToggleAudio();
              }}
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
              onClick={(e) => {
                e.stopPropagation();
                onToggleVideo();
              }}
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
              onClick={(e) => {
                e.stopPropagation();
                onToggleScreenShare();
              }}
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
              onClick={(e) => {
                e.stopPropagation();
                setIsSettingsOpen(true);
              }}
              className={`${controlButtonClass} bg-gray-600 hover:bg-gray-700 text-white`}
              size="sm"
            >
              <Settings className="h-5 w-5" />
            </Button>

            {/* Chat */}
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onToggleChat();
              }}
              className={`${controlButtonClass} bg-gray-600 hover:bg-gray-700 text-white`}
              size="sm"
            >
              <MessageSquare className="h-5 w-5" />
            </Button>

            {/* End Meeting */}
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onEndMeeting();
              }}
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

export default DraggableMeetingControls;
