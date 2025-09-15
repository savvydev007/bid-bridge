
import React from 'react';
import { Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { Editor } from '@tiptap/react';

interface LinkSectionProps {
  editor: Editor | null;
  showLinkDialog: boolean;
  setShowLinkDialog: (show: boolean) => void;
  linkUrl: string;
  setLinkUrl: (url: string) => void;
  handleAddLink: () => void;
}

const LinkSection: React.FC<LinkSectionProps> = ({
  editor,
  showLinkDialog,
  setShowLinkDialog,
  linkUrl,
  setLinkUrl,
  handleAddLink
}) => {
  return (
    <Popover open={showLinkDialog} onOpenChange={setShowLinkDialog}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={`h-8 w-8 p-0 ${editor?.isActive('link') ? 'bg-gray-200' : ''}`}
        >
          <LinkIcon className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-2">
          <h4 className="font-medium">Add Link</h4>
          <Input
            placeholder="Enter URL"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleAddLink();
              }
            }}
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleAddLink}>Add Link</Button>
            <Button size="sm" variant="outline" onClick={() => setShowLinkDialog(false)}>Cancel</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LinkSection;
