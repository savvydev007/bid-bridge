
import React from 'react';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { SupabaseStatusIndicator } from '@/components/ui/supabase-status-indicator';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface BidNavigatorHeaderProps {
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

const BidNavigatorHeader: React.FC<BidNavigatorHeaderProps> = ({ activeTab, setActiveTab }) => {
  const { selectedProjectId } = useBidNavigator?.() || { selectedProjectId: null };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#004aad]">BID Navigator</h1>
          <p className="text-muted-foreground">
            Upload and analyze bid documents to create your Goal Action Plan
          </p>
        </div>
        <SupabaseStatusIndicator />
      </div>
      
      {selectedProjectId && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-md">
          <p className="text-sm text-blue-700">
            Project selected. You can now upload documents and generate a Goal Action Plan.
          </p>
        </div>
      )}
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="document-upload">Document Upload</TabsTrigger>
          <TabsTrigger value="goal-action-plan">Goal Action Plan</TabsTrigger>
          <TabsTrigger value="bid-guardian">BID Guardian</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
};

export default BidNavigatorHeader;
