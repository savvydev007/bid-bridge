
import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import ScenarioBuilder from '@/components/risk-shield/ScenarioBuilder';
import KnowledgeRepository from '@/components/risk-shield/KnowledgeRepository';
import CompetitiveInsights from '@/components/risk-shield/CompetitiveInsights';

const RiskShieldPage: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-[#004aad]" />
              <h1 className="text-2xl md:text-3xl font-bold text-[#004aad]">RiskShield</h1>
            </div>
            <p className="text-gray-600">Prepare your team for real-world bidding challenges through scenario-based training</p>
          </div>
        </div>

        <Tabs defaultValue="scenario-builder" className="w-full">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="scenario-builder" className="data-[state=active]:bg-[#004aad]">
              Scenario Builder
            </TabsTrigger>
            <TabsTrigger value="repository" className="data-[state=active]:bg-[#004aad]">
              Knowledge Base
            </TabsTrigger>
            <TabsTrigger value="competitive" className="data-[state=active]:bg-[#004aad]">Risk & Bid AI Coach</TabsTrigger>
          </TabsList>

          <TabsContent value="scenario-builder" className="space-y-4 animate-fadeIn">
            <Card className="border-t-4 border-t-[#004aad]">
              <ScenarioBuilder onScenarioCreated={setActiveScenario} />
            </Card>
          </TabsContent>

          <TabsContent value="repository" className="space-y-4 animate-fadeIn">
            <Card className="border-t-4 border-t-[#004aad]">
              <KnowledgeRepository />
            </Card>
          </TabsContent>

          <TabsContent value="competitive" className="space-y-4 animate-fadeIn">
            <Card className="bg-transparent">
              <CompetitiveInsights />
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default RiskShieldPage;
