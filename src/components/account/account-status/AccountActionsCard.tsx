import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Power, Trash } from 'lucide-react';
interface AccountActionsCardProps {
  onDeactivateAccount: () => void;
  onDeleteAccount: () => void;
}
const AccountActionsCard = ({
  onDeactivateAccount,
  onDeleteAccount
}: AccountActionsCardProps) => {
  return <Card>
      <CardHeader>
        <CardTitle className="flex items-center text-destructive">
          <Power className="mr-2 h-5 w-5" />
          Account Actions
        </CardTitle>
        <CardDescription>
          Actions that affect your account status
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <h4 className="font-medium mb-2">Deactivate Account</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Temporarily disable your account. You can reactivate it at any time by signing in again.
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button className="bg-[#004aad] text-white border-2 border-black hover:bg-[#007bff]">
                  <Power className="mr-2 h-4 w-4" />
                  Deactivate Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-white">
                <AlertDialogHeader>
                  <AlertDialogTitle>Deactivate your account?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your account will be temporarily disabled. You will not receive emails or notifications. You can reactivate your account at any time by signing in again.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={onDeactivateAccount} className="bg-[#004aad] text-white border-2 border-black hover:bg-[#007bff]">
                    Yes, Deactivate Account
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          
          <div className="pt-6 border-t">
            <h4 className="font-medium text-destructive mb-2">Delete Account Permanently</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Permanently delete your account and all associated data. This action cannot be undone.
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="bg-red-600 hover:bg-red-700 text-white">
                  <Trash className="mr-2 h-4 w-4" />
                  Delete Account
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-white">
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={onDeleteAccount} className="bg-red-600 hover:bg-red-700 text-white">
                    Yes, Delete Permanently
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardContent>
    </Card>;
};
export default AccountActionsCard;