
import React from 'react';
import { 
  Mic, MicOff, Video, VideoOff, ScreenShare, Phone, 
  MessageSquare, FileText, ListChecks 
} from 'lucide-react';

interface MeetingControlsProps {
  isMuted: boolean;
  isVideoOn: boolean;
  isScreenSharing: boolean;
  onToggleMute: () => void;
  onToggleVideo: () => void;
  onToggleScreenShare: () => void;
  onToggleChat: () => void;
  onToggleNotes: () => void;
  onToggleDocuments: () => void;
  activePanel: 'chat' | 'notes' | 'documents' | null;
}

const MeetingControls: React.FC<MeetingControlsProps> = ({
  isMuted,
  isVideoOn,
  isScreenSharing,
  onToggleMute,
  onToggleVideo,
  onToggleScreenShare,
  onToggleChat,
  onToggleNotes,
  onToggleDocuments,
  activePanel,
}) => {
  return (
    <div className="p-4 bg-white border-t flex flex-wrap justify-center gap-2 md:gap-4">
      <button
        onClick={onToggleMute}
        className={`p-3 rounded-full ${
          isMuted ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
      </button>
      
      <button
        onClick={onToggleVideo}
        className={`p-3 rounded-full ${
          !isVideoOn ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        {!isVideoOn ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
      </button>
      
      <button
        onClick={onToggleScreenShare}
        className={`p-3 rounded-full ${
          isScreenSharing ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <ScreenShare className="h-5 w-5" />
      </button>
      
      <div className="h-10 border-r border-gray-300 mx-1"></div>
      
      <button
        onClick={onToggleChat}
        className={`p-3 rounded-full ${
          activePanel === 'chat' ? 'bg-[#007bff] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <MessageSquare className="h-5 w-5" />
      </button>
      
      <button
        onClick={onToggleNotes}
        className={`p-3 rounded-full ${
          activePanel === 'notes' ? 'bg-[#007bff] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <ListChecks className="h-5 w-5" />
      </button>
      
      <button
        onClick={onToggleDocuments}
        className={`p-3 rounded-full ${
          activePanel === 'documents' ? 'bg-[#007bff] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        <FileText className="h-5 w-5" />
      </button>
      
      <div className="h-10 border-r border-gray-300 mx-1"></div>
      
      <button className="p-3 rounded-full bg-red-500 text-white hover:bg-red-600">
        <Phone className="h-5 w-5 transform rotate-135" />
      </button>
    </div>
  );
};

export default MeetingControls;
