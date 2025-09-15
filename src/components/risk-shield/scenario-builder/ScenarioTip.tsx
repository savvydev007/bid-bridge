
import React from 'react';
import { Lightbulb } from 'lucide-react';

const ScenarioTip: React.FC = () => {
  return (
    <div className="flex items-center gap-2 bg-blue-50 p-3 rounded-lg border border-blue-100">
      <Lightbulb className="h-5 w-5 text-[#007bff]" />
      <p className="text-xs text-gray-600">Tip: Create scenarios based on past bid challenges to better prepare your team</p>
    </div>
  );
};

export default ScenarioTip;
