
import React from 'react';
import ScenarioBuilder from './scenario-builder/ScenarioBuilder';

interface ScenarioBuilderWrapperProps {
  onScenarioCreated: (scenarioId: string) => void;
}

const ScenarioBuilderWrapper: React.FC<ScenarioBuilderWrapperProps> = ({ onScenarioCreated }) => {
  return <ScenarioBuilder onScenarioCreated={onScenarioCreated} />;
};

export default ScenarioBuilderWrapper;
