
import React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  MoreVertical, 
  Settings, 
  Info, 
  Keyboard, 
  Monitor,
  Volume2,
  Wifi
} from 'lucide-react';

interface MeetingOptionsMenuProps {
  onSettings: () => void;
  onShowInfo: () => void;
  onShowKeyboardShortcuts: () => void;
  onAudioSettings: () => void;
  onVideoSettings: () => void;
  onConnectionInfo: () => void;
}

const MeetingOptionsMenu: React.FC<MeetingOptionsMenuProps> = ({
  onSettings,
  onShowInfo,
  onShowKeyboardShortcuts,
  onAudioSettings,
  onVideoSettings,
  onConnectionInfo
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="text-white border-gray-600 hover:bg-gray-700">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg z-50"
      >
        <DropdownMenuItem onClick={onSettings} className="hover:bg-gray-100 dark:hover:bg-gray-700">
          <Settings className="mr-2 h-4 w-4" />
          Meeting Settings
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onVideoSettings} className="hover:bg-gray-100 dark:hover:bg-gray-700">
          <Monitor className="mr-2 h-4 w-4" />
          Video Settings
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onAudioSettings} className="hover:bg-gray-100 dark:hover:bg-gray-700">
          <Volume2 className="mr-2 h-4 w-4" />
          Audio Settings
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-600" />
        <DropdownMenuItem onClick={onShowInfo} className="hover:bg-gray-100 dark:hover:bg-gray-700">
          <Info className="mr-2 h-4 w-4" />
          Meeting Info
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onConnectionInfo} className="hover:bg-gray-100 dark:hover:bg-gray-700">
          <Wifi className="mr-2 h-4 w-4" />
          Connection Info
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onShowKeyboardShortcuts} className="hover:bg-gray-100 dark:hover:bg-gray-700">
          <Keyboard className="mr-2 h-4 w-4" />
          Keyboard Shortcuts
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MeetingOptionsMenu;
