
import React from 'react';
import { TabsList, TabsTrigger } from '@/components/ui/tabs';

const TabNav: React.FC = () => {
  return (
    <TabsList className="grid w-full grid-cols-3 mb-6">
      <TabsTrigger value="scenarios" className="data-[state=active]:bg-[#004aad]">
        Scenarios
      </TabsTrigger>
      <TabsTrigger value="templates" className="data-[state=active]:bg-[#004aad]">
        Templates
      </TabsTrigger>
      <TabsTrigger value="checklists" className="data-[state=active]:bg-[#004aad]">
        Checklists
      </TabsTrigger>
    </TabsList>
  );
};

export default TabNav;
