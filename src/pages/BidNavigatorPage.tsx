
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import BidNavigator from '@/components/bid-navigator/BidNavigator';
import { BidNavigatorProvider } from '@/contexts/bid-navigator';
import { SupabaseStatusProvider } from '@/contexts/supabase-status/SupabaseStatusProvider';

const BidNavigatorPage: React.FC = () => {
  return (
    <DashboardLayout>
      <SupabaseStatusProvider>
        <BidNavigatorProvider>
          <BidNavigator />
        </BidNavigatorProvider>
      </SupabaseStatusProvider>
    </DashboardLayout>
  );
};

export default BidNavigatorPage;
