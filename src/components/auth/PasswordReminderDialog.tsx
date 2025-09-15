
import React from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';

interface PasswordReminderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: () => void;
  isLoading: boolean;
}

const PasswordReminderDialog: React.FC<PasswordReminderDialogProps> = ({ 
  open, 
  onOpenChange, 
  onComplete,
  isLoading
}) => {
  // Force dialog to be open when required
  React.useEffect(() => {
    if (open && !isLoading) {
      // console.log('Password reminder dialog is now visible');
    }
  }, [open, isLoading]);

  return (
    <Dialog open={open} onOpenChange={(newOpen) => {
      // Only allow closing the dialog if we're not currently loading
      if (!isLoading || !newOpen) {
        onOpenChange(newOpen);
      }
    }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold text-[#004aad]">
            Important: Remember Your Password
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600 mt-2">
            Please save your password before continuing
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="text-center text-gray-700">
            Please write down or save your password in a secure location.
          </p>
          <p className="text-center text-gray-700 mt-2">
            We recommend using a password manager for the best security.
          </p>
          
          <p className="text-center text-gray-700 mt-4 font-medium">
            Click "Continue" below to finish creating your account.
          </p>
        </div>
        <DialogFooter className="flex flex-col sm:flex-row sm:justify-center">
          <Button 
            onClick={onComplete} 
            className="w-full bg-[#ffd700] text-[#004aad] hover:bg-[#ffd700]/90"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              'Continue'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PasswordReminderDialog;
