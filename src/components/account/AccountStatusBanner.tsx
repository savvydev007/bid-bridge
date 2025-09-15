
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDays, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AccountStatusBannerProps {
  subscriptionPlan: string;
  renewalDate: string;
}

const AccountStatusBanner: React.FC<AccountStatusBannerProps> = ({ 
  subscriptionPlan, 
  renewalDate 
}) => {
  const navigate = useNavigate();
  const expiryDate = new Date(renewalDate);
  const currentDate = new Date();
  const daysLeft = Math.ceil((expiryDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));
  
  const isExpiringSoon = daysLeft <= 3 && daysLeft > 0;
  const isExpired = daysLeft <= 0;
  const isFree = subscriptionPlan === 'Free';
  
  if (isFree && isExpired) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md flex justify-between items-center mb-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
          <span className="text-red-700">Your free trial has expired. Subscribe to continue using BIDBridgeVen.</span>
        </div>
        <Button 
          onClick={() => navigate('/subscription-plans')}
          className="bg-red-600 hover:bg-red-700"
        >
          Subscribe Now
        </Button>
      </div>
    );
  }
  
  if (isExpiringSoon) {
    return (
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-md flex justify-between items-center mb-4">
        <div className="flex items-center">
          <CalendarDays className="h-5 w-5 text-amber-500 mr-2" />
          <span className="text-amber-700">Your {isFree ? 'free trial' : 'subscription'} expires in {daysLeft} days.</span>
        </div>
        <Button 
          onClick={() => navigate('/billing')}
          variant="outline"
          className="border-amber-300 text-amber-700 hover:bg-amber-100"
        >
          {isFree ? 'Subscribe Now' : 'Manage Subscription'}
        </Button>
      </div>
    );
  }
  
  return null;
};

export default AccountStatusBanner;
