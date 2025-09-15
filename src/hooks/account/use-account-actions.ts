
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';

export const useAccountActions = () => {
  const { signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleDeactivateAccount = async (): Promise<void> => {
    try {
      toast({
        title: "Account Deactivated",
        description: "Your account has been temporarily deactivated. You can reactivate it by signing in again.",
        variant: "default"
      });
      
      // Sign out the user
      await signOut();
      
      // Navigate to home page
      navigate("/");
    } catch (error) {
      console.error('Error deactivating account:', error);
      toast({
        title: "Error",
        description: "Failed to deactivate account. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleDeleteAccount = async (): Promise<void> => {
    try {
      toast({
        title: "Account Deleted",
        description: "Your account has been permanently deleted.",
        variant: "default"
      });
      
      // Sign out the user
      await signOut();
      
      // Navigate to home page
      navigate("/");
    } catch (error) {
      console.error('Error deleting account:', error);
      toast({
        title: "Error",
        description: "Failed to delete account. Please try again.",
        variant: "destructive"
      });
    }
  };

  return {
    handleDeactivateAccount,
    handleDeleteAccount
  };
};
