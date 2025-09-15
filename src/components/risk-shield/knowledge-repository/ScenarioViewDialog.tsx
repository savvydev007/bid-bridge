
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { RiskScenario } from '@/types/risk-shield';
import { Calendar, DollarSign, Building2, User, Mail, FileText, Hash } from 'lucide-react';

interface ScenarioViewDialogProps {
  scenario: RiskScenario | null;
  isOpen: boolean;
  onClose: () => void;
}

const ScenarioViewDialog: React.FC<ScenarioViewDialogProps> = ({ scenario, isOpen, onClose }) => {
  if (!scenario) return null;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'expert':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      case 'archived':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-[#004aad]">{scenario.title}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge className={getDifficultyColor(scenario.difficulty)}>
              {scenario.difficulty}
            </Badge>
            <Badge className={getStatusColor(scenario.status)}>
              {scenario.status}
            </Badge>
            <Badge variant="outline">
              {scenario.scenario_type}
            </Badge>
          </div>

          {/* Description */}
          {scenario.description && (
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-gray-700">{scenario.description}</p>
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scenario.industry_naics && (
              <div className="flex items-center gap-2">
                <Hash className="h-4 w-4 text-gray-400" />
                <span className="text-sm"><strong>NAICS:</strong> {scenario.industry_naics}</span>
              </div>
            )}
            {scenario.solicitation_type && (
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-400" />
                <span className="text-sm"><strong>Type:</strong> {scenario.solicitation_type}</span>
              </div>
            )}
            {scenario.issuing_agency && (
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-gray-400" />
                <span className="text-sm"><strong>Agency:</strong> {scenario.issuing_agency}</span>
              </div>
            )}
            {scenario.submission_deadline && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-sm"><strong>Deadline:</strong> {scenario.submission_deadline}</span>
              </div>
            )}
            {scenario.contract_value && (
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <span className="text-sm"><strong>Value:</strong> {scenario.contract_value}</span>
              </div>
            )}
            {scenario.solicitation_number && (
              <div className="flex items-center gap-2">
                <Hash className="h-4 w-4 text-gray-400" />
                <span className="text-sm"><strong>Sol. #:</strong> {scenario.solicitation_number}</span>
              </div>
            )}
          </div>

          {/* Lead Information */}
          {(scenario.lead_name || scenario.lead_title || scenario.lead_email) && (
            <div>
              <h3 className="font-semibold mb-2">Scenario Lead</h3>
              <div className="space-y-2">
                {scenario.lead_name && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{scenario.lead_name}</span>
                    {scenario.lead_title && <span className="text-sm text-gray-500">- {scenario.lead_title}</span>}
                  </div>
                )}
                {scenario.lead_email && (
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{scenario.lead_email}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Challenges */}
          {scenario.challenges && scenario.challenges.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Key Challenges</h3>
              <ul className="list-disc list-inside space-y-1">
                {scenario.challenges.map((challenge, index) => (
                  <li key={index} className="text-sm text-gray-700">{challenge}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Expected Outcomes */}
          {scenario.expected_outcomes && scenario.expected_outcomes.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Expected Outcomes</h3>
              <ul className="list-disc list-inside space-y-1">
                {scenario.expected_outcomes.map((outcome, index) => (
                  <li key={index} className="text-sm text-gray-700">{outcome}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Tags */}
          {scenario.tags && scenario.tags.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {scenario.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* RFP Link */}
          {scenario.rfp_link && (
            <div>
              <h3 className="font-semibold mb-2">RFP Link</h3>
              <a 
                href={scenario.rfp_link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline break-all"
              >
                {scenario.rfp_link}
              </a>
            </div>
          )}

          {/* Mitigation Plan */}
          {scenario.mitigation_plan && (
            <div>
              <h3 className="font-semibold mb-2">Mitigation Plan</h3>
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                {scenario.mitigation_plan.riskChallenge && (
                  <div>
                    <h4 className="font-medium text-sm">Risk Challenge:</h4>
                    <p className="text-sm text-gray-700">{scenario.mitigation_plan.riskChallenge}</p>
                  </div>
                )}
                {scenario.mitigation_plan.impactIfNotAddressed && (
                  <div>
                    <h4 className="font-medium text-sm">Impact if Not Addressed:</h4>
                    <p className="text-sm text-gray-700">{scenario.mitigation_plan.impactIfNotAddressed}</p>
                  </div>
                )}
                {scenario.mitigation_plan.mitigationSteps && scenario.mitigation_plan.mitigationSteps.length > 0 && (
                  <div>
                    <h4 className="font-medium text-sm">Mitigation Steps:</h4>
                    <ul className="list-disc list-inside space-y-1">
                      {scenario.mitigation_plan.mitigationSteps.map((step, index) => (
                        <li key={index} className="text-sm text-gray-700">{step}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {scenario.mitigation_plan.contingencyPlan && (
                  <div>
                    <h4 className="font-medium text-sm">Contingency Plan:</h4>
                    <p className="text-sm text-gray-700">{scenario.mitigation_plan.contingencyPlan}</p>
                  </div>
                )}
                {scenario.mitigation_plan.ownerResponsiblePerson && (
                  <div>
                    <h4 className="font-medium text-sm">Responsible Person:</h4>
                    <p className="text-sm text-gray-700">{scenario.mitigation_plan.ownerResponsiblePerson}</p>
                  </div>
                )}
                {scenario.mitigation_plan.timelineForExecution && (
                  <div>
                    <h4 className="font-medium text-sm">Timeline:</h4>
                    <p className="text-sm text-gray-700">{scenario.mitigation_plan.timelineForExecution}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="border-t pt-4 text-xs text-gray-500">
            <p>Created: {new Date(scenario.created_at).toLocaleDateString()}</p>
            <p>Updated: {new Date(scenario.updated_at).toLocaleDateString()}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScenarioViewDialog;
