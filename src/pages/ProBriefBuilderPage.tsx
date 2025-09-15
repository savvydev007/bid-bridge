
import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import ProBriefBuilder from '@/components/pro-brief-builder/ProBriefBuilder';
import { BidNavigatorProvider } from '@/contexts/bid-navigator';
import { SupabaseStatusProvider } from '@/contexts/supabase-status/SupabaseStatusProvider';

const ProBriefBuilderPage: React.FC = () => {
  return (
    <DashboardLayout>
      <SupabaseStatusProvider>
        <BidNavigatorProvider>
          <ProBriefBuilder />
        </BidNavigatorProvider>
      </SupabaseStatusProvider>
    </DashboardLayout>
  );
};

export default ProBriefBuilderPage;
