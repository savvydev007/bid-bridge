
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import CreateNewTab from './tabs/CreateNewTab';

interface CreateOptionsSectionProps {
  onScenarioCreated: (scenarioId: string) => void;
}

const CreateOptionsSection: React.FC<CreateOptionsSectionProps> = ({
  onScenarioCreated
}) => {
  return (
    <Card>
      <CardContent className="p-6">
        <CreateNewTab 
          onScenarioCreated={onScenarioCreated}
        />
      </CardContent>
    </Card>
  );
};

export default CreateOptionsSection;
