
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CreateOptionsSection from './CreateOptionsSection';
import { useRiskScenarios } from '@/hooks/use-risk-scenarios';

interface ScenarioBuilderProps {
  onScenarioCreated: (scenarioId: string) => void;
}

const ScenarioBuilder: React.FC<ScenarioBuilderProps> = ({ onScenarioCreated }) => {
  const { scenarios, loading } = useRiskScenarios();

  return (
    <div className="space-y-6">
      <CardHeader className="px-0">
        <CardTitle className="text-xl font-semibold text-[#004aad]">
          Scenario Builder
        </CardTitle>
        <p className="text-gray-600">
          Create realistic training scenarios to prepare your team for complex bidding challenges
        </p>
      </CardHeader>

      <CardContent className="px-0">
        <CreateOptionsSection onScenarioCreated={onScenarioCreated} />
      </CardContent>

      {/* Display existing scenarios if any */}
      {scenarios.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Scenarios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {scenarios.map((scenario) => (
                <div key={scenario.id} className="p-4 border rounded-lg">
                  <h3 className="font-semibold">{scenario.title}</h3>
                  <p className="text-sm text-gray-600">{scenario.description}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {scenario.scenario_type}
                    </span>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      {scenario.difficulty}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                      {scenario.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ScenarioBuilder;
