
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, Mail, Share2 } from 'lucide-react';
import { toast } from 'sonner';

interface InviteMeetingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  meetingId: string;
  meetingTitle: string;
}

const InviteMeetingDialog: React.FC<InviteMeetingDialogProps> = ({
  isOpen,
  onClose,
  meetingId,
  meetingTitle
}) => {
  const [emailInput, setEmailInput] = useState('');
  const meetingUrl = `${window.location.origin}/meeting/${meetingId}`;

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy:', error);
      toast.error('Failed to copy to clipboard');
    }
  };

  const sendEmailInvite = () => {
    const subject = `Invitation to join: ${meetingTitle}`;
    const body = `You're invited to join the meeting "${meetingTitle}"\n\nJoin here: ${meetingUrl}\n\nMeeting ID: ${meetingId}`;
    const mailtoUrl = `mailto:${emailInput}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl);
    toast.success('Email invitation opened');
  };

  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: meetingTitle,
          text: `Join the meeting: ${meetingTitle}`,
          url: meetingUrl,
        });
      } catch (error) {
        console.error('Share failed:', error);
      }
    } else {
      copyToClipboard(meetingUrl);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-white">Invite to Meeting</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="meeting-url" className="text-gray-700 dark:text-gray-300">Meeting Link</Label>
            <div className="flex mt-2">
              <Input
                id="meeting-url"
                value={meetingUrl}
                readOnly
                className="flex-1 bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
              />
              <Button
                onClick={() => copyToClipboard(meetingUrl)}
                variant="outline"
                size="sm"
                className="ml-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <Label htmlFor="meeting-id" className="text-gray-700 dark:text-gray-300">Meeting ID</Label>
            <div className="flex mt-2">
              <Input
                id="meeting-id"
                value={meetingId}
                readOnly
                className="flex-1 bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
              />
              <Button
                onClick={() => copyToClipboard(meetingId)}
                variant="outline"
                size="sm"
                className="ml-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <Label htmlFor="email-invite" className="text-gray-700 dark:text-gray-300">Send Email Invitation</Label>
            <div className="flex mt-2">
              <Input
                id="email-invite"
                type="email"
                placeholder="Enter email address"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
              <Button
                onClick={sendEmailInvite}
                variant="outline"
                size="sm"
                className="ml-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                disabled={!emailInput}
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex justify-between">
            <Button 
              onClick={shareNative} 
              variant="outline"
              className="border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button 
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Done
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InviteMeetingDialog;
