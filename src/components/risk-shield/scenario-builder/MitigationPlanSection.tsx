
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { MitigationPlan } from '@/types/risk-shield';

interface MitigationPlanSectionProps {
  mitigationPlan: MitigationPlan;
  onChange: (mitigationPlan: MitigationPlan) => void;
}

const MitigationPlanSection: React.FC<MitigationPlanSectionProps> = ({
  mitigationPlan,
  onChange
}) => {
  const handleChange = (field: keyof MitigationPlan, value: string | string[]) => {
    onChange({
      ...mitigationPlan,
      [field]: value
    });
  };

  const handleStepChange = (index: number, value: string) => {
    const updatedSteps = [...mitigationPlan.mitigationSteps];
    updatedSteps[index] = value;
    handleChange('mitigationSteps', updatedSteps);
  };

  const addMitigationStep = () => {
    handleChange('mitigationSteps', [...mitigationPlan.mitigationSteps, '']);
  };

  const removeMitigationStep = (index: number) => {
    const updatedSteps = mitigationPlan.mitigationSteps.filter((_, i) => i !== index);
    handleChange('mitigationSteps', updatedSteps);
  };

  return (
    <Card className="border border-gray-200">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-[#004aad]">
          <Shield className="h-5 w-5" />
          Mitigation Plan
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Risk Challenge */}
        <div className="space-y-2">
          <Label htmlFor="riskChallenge" className="flex items-center gap-2 font-medium">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Risk Challenge
          </Label>
          <Textarea
            id="riskChallenge"
            placeholder="Describe the primary risk or challenge this scenario addresses..."
            value={mitigationPlan.riskChallenge || ''}
            onChange={(e) => handleChange('riskChallenge', e.target.value)}
            className="min-h-20"
          />
        </div>

        {/* Impact if Not Addressed */}
        <div className="space-y-2">
          <Label htmlFor="impactIfNotAddressed" className="font-medium">
            Impact if Not Addressed
          </Label>
          <Textarea
            id="impactIfNotAddressed"
            placeholder="What could happen if this risk is not mitigated..."
            value={mitigationPlan.impactIfNotAddressed || ''}
            onChange={(e) => handleChange('impactIfNotAddressed', e.target.value)}
            className="min-h-20"
          />
        </div>

        {/* Mitigation Steps */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 font-medium">
            <CheckCircle className="h-4 w-4 text-green-500" />
            Mitigation Steps
          </Label>
          {mitigationPlan.mitigationSteps.map((step, index) => (
            <div key={index} className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder={`Step ${index + 1}...`}
                  value={step}
                  onChange={(e) => handleStepChange(index, e.target.value)}
                />
              </div>
              <button
                type="button"
                onClick={() => removeMitigationStep(index)}
                className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-md"
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addMitigationStep}
            className="text-[#004aad] hover:bg-blue-50 px-3 py-2 rounded-md text-sm"
          >
            + Add Mitigation Step
          </button>
        </div>

        {/* Contingency Plan */}
        <div className="space-y-2">
          <Label htmlFor="contingencyPlan" className="font-medium">
            Contingency Plan
          </Label>
          <Textarea
            id="contingencyPlan"
            placeholder="Backup plan if primary mitigation fails..."
            value={mitigationPlan.contingencyPlan || ''}
            onChange={(e) => handleChange('contingencyPlan', e.target.value)}
            className="min-h-20"
          />
        </div>

        {/* Owner/Responsible Person */}
        <div className="space-y-2">
          <Label htmlFor="ownerResponsiblePerson" className="font-medium">
            Owner/Responsible Person
          </Label>
          <Input
            id="ownerResponsiblePerson"
            placeholder="Who is responsible for executing this plan..."
            value={mitigationPlan.ownerResponsiblePerson || ''}
            onChange={(e) => handleChange('ownerResponsiblePerson', e.target.value)}
          />
        </div>

        {/* Timeline for Execution */}
        <div className="space-y-2">
          <Label htmlFor="timelineForExecution" className="font-medium">
            Timeline for Execution
          </Label>
          <Input
            id="timelineForExecution"
            placeholder="When should this plan be executed..."
            value={mitigationPlan.timelineForExecution || ''}
            onChange={(e) => handleChange('timelineForExecution', e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default MitigationPlanSection;
