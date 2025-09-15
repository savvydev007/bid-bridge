
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, LifeBuoy, CreditCard, Settings, Link as LinkIcon, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { UserInfo } from '@/contexts/auth-context';
import { getDisplayName, getUserDisplayInfo } from '@/utils/displayName';

interface UserDropdownProps {
  user: UserInfo | null;
  onSignOut: () => void;
}

const UserDropdown: React.FC<UserDropdownProps> = ({
  user,
  onSignOut
}) => {
  const [displayName, setDisplayName] = useState<string>(`${user?.firstName} ${user?.lastName}`);
  const navigate = useNavigate();
  
  useEffect(() => {
    const loadDisplayName = async () => {
      if (!user?.id) {
        // Fallback to basic user info
        const fallbackName = `${user?.firstName} ${user?.lastName}`
          || user?.email?.split('@')[0] || 'User';
        setDisplayName(fallbackName);
        return;
      }

      try {
        const userDisplayInfo = await getUserDisplayInfo(user.id, user.role);
        if (userDisplayInfo) {
          const name = getDisplayName(userDisplayInfo);
          setDisplayName(name);
        } else {
          // Fallback to basic user info
          const fallbackName = user.name || user.email?.split('@')[0] || 'User';
          setDisplayName(fallbackName);
        }
      } catch (error) {
        console.error('Error loading display name:', error);
        // Fallback to basic user info
        const fallbackName = user.name || user.email?.split('@')[0] || 'User';
        setDisplayName(fallbackName);
      }
    };

    loadDisplayName();
  }, [user]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="hidden md:flex h-9 gap-2">
          <User size={16} />
          <span>{displayName}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-white shadow-md">
        <DropdownMenuLabel className="font-semibold">My Account</DropdownMenuLabel>
        <DropdownMenuLabel className="font-semibold bg-yellow-200 px-2 py-1 rounded">
          BIDV_{user.accountId}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {user.role === "admin" && <DropdownMenuItem onClick={() => navigate('/dashboard')} className="cursor-pointer">
          Dashboard
        </DropdownMenuItem>}
        {user.role === "admin" && <DropdownMenuItem onClick={() => navigate('/account')} className="cursor-pointer">
          <UserCircle className="mr-2 h-4 w-4" />
          <span>Account</span>
        </DropdownMenuItem>}
        {user.role === "admin" && <DropdownMenuItem onClick={() => navigate('/billing')} className="cursor-pointer">
          <CreditCard className="mr-2 h-4 w-4" />
          <span>Billing & Subscription</span>
        </DropdownMenuItem>}
        {user.role === "admin" && <DropdownMenuItem onClick={() => navigate('/preferences')} className="cursor-pointer">
          <Settings className="mr-2 h-4 w-4" />
          <span>Preferences</span>
        </DropdownMenuItem>}
        {user.role === "admin" && <DropdownMenuItem onClick={() => navigate('/integrations')} className="cursor-pointer">
          <LinkIcon className="mr-2 h-4 w-4" />
          <span>Integrations</span>
        </DropdownMenuItem>}
        <DropdownMenuItem onClick={() => navigate('/help-ticket')} className="cursor-pointer">
          <LifeBuoy className="mr-2 h-4 w-4" />
          <span>Submit a Help Ticket</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onSignOut} className="text-red-500 cursor-pointer">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
