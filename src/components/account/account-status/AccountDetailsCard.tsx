
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AccountInfo } from '@/hooks/account/types';

interface AccountDetailsCardProps {
  accountInfo: AccountInfo | null;
  accountCreationDate: string;
  userEmail?: string;
  userFullName?: string;
}

const AccountDetailsCard = ({ 
  accountInfo, 
  accountCreationDate, 
  userEmail, 
  userFullName 
}: AccountDetailsCardProps) => {
  const navigate = useNavigate();
  
  // Calculate upload percentage
  const uploadPercentage = accountInfo && accountInfo.uploads_used && accountInfo.uploads_limit
    ? Math.min(100, Math.round((accountInfo.uploads_used / accountInfo.uploads_limit) * 100))
    : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="mr-2 h-5 w-5" />
          Account Details
        </CardTitle>
        <CardDescription>
          View your account information
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {accountInfo && accountInfo.account_id && (
            <div className="bg-gray-50 p-3 rounded-md border mb-4">
              <p className="text-sm text-gray-600">Account ID</p>
              <p className="font-mono font-medium">{accountInfo.account_id}</p>
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-sm text-muted-foreground">Email Address</p>
              <p className="font-medium">{userEmail || 'Not available'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Full Name</p>
              <p className="font-medium">{userFullName || 'Not available'}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-sm text-muted-foreground">Account Created</p>
              <p className="font-medium">{accountCreationDate}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Account Status</p>
              <p className="font-medium">Active</p>
            </div>
          </div>
          
          {accountInfo && accountInfo.uploads_used !== undefined && accountInfo.uploads_limit !== undefined && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground mb-1">Upload Usage</p>
              <div className="flex justify-between text-xs mb-1">
                <span>{accountInfo.uploads_used} of {accountInfo.uploads_limit} uploads used</span>
                <span>{Math.max(0, accountInfo.uploads_limit - accountInfo.uploads_used)} remaining</span>
              </div>
              <Progress value={uploadPercentage} className="h-2" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AccountDetailsCard;
