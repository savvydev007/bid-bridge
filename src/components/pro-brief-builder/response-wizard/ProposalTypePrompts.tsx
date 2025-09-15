
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Clock, Play } from 'lucide-react';
import { ProposalStatuses } from './types';

interface ProposalTypePromptsProps {
  enabledProposalTypes: string[];
  proposalStatuses: ProposalStatuses;
  onStartProposal: (proposalType: string) => void;
  onViewProposal?: (proposalType: string) => void;
}

const ProposalTypePrompts: React.FC<ProposalTypePromptsProps> = ({
  enabledProposalTypes,
  proposalStatuses,
  onStartProposal,
  onViewProposal
}) => {
  // Only show these 4 active proposal types
  const activeProposalTypes = ['executiveSummary', 'technicalProposal', 'costProposal', 'teamRoles'];
  
  // Filter enabled types to only include active ones
  const filteredProposalTypes = enabledProposalTypes.filter(type => 
    activeProposalTypes.includes(type)
  );

  const formatProposalType = (type: string) => {
    const typeMap: Record<string, string> = {
      executiveSummary: 'Executive Summary',
      technicalProposal: 'Technical Proposal',
      costProposal: 'Cost Proposal (or Pricing Proposal)',
      teamRoles: 'Team & Roles'
    };
    return typeMap[type] || type.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim();
  };

  const getProposalTypeDescription = (type: string) => {
    const descriptions: Record<string, string> = {
      executiveSummary: "A high-level overview of your proposal highlighting key points and value proposition",
      technicalProposal: "Detailed technical approach, methodology, and solution architecture",
      costProposal: "Comprehensive pricing breakdown and cost justification",
      teamRoles: "Team structure, key personnel, and organizational approach for the project"
    };
    return descriptions[type] || "Complete this section to strengthen your proposal";
  };

  const getStatusInfo = (type: string) => {
    const status = proposalStatuses[type];
    if (!status) {
      return {
        icon: Play,
        text: 'Start',
        color: 'bg-blue-500 hover:bg-blue-600'
      };
    }
    if (status.completed) {
      return {
        icon: CheckCircle2,
        text: 'Completed',
        color: 'bg-green-500 hover:bg-green-600'
      };
    }
    if (status.started) {
      return {
        icon: Clock,
        text: 'Continue',
        color: 'bg-orange-500 hover:bg-orange-600'
      };
    }
    return {
      icon: Play,
      text: 'Start',
      color: 'bg-blue-500 hover:bg-blue-600'
    };
  };

  const getProgressDisplay = (type: string) => {
    const status = proposalStatuses[type];
    if (!status) {
      return {
        steps: '0 of 0 steps',
        percentage: 0
      };
    }

    // If completed, show 100% completion
    if (status.completed) {
      return {
        steps: `${status.totalSteps} of ${status.totalSteps} steps`,
        percentage: 100
      };
    }

    // Otherwise show current progress
    return {
      steps: `${status.currentStep} of ${status.totalSteps} steps`,
      percentage: Math.round(status.currentStep / status.totalSteps * 100)
    };
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-[#004aad] mb-2">
          Build Your Proposal Sections
        </h2>
        <p className="text-gray-600">
          Complete each section using our guided Response Wizard to create a comprehensive proposal.
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        {filteredProposalTypes.map(type => {
          const status = getStatusInfo(type);
          const StatusIcon = status.icon;
          const progress = getProgressDisplay(type);

          return (
            <Card key={type} className="border border-gray-200 hover:border-[#007bff]/30 transition-all">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <span className="text-lg text-[#004aad]">
                    {formatProposalType(type)}
                  </span>
                  <div className="flex items-center gap-2">
                    <StatusIcon className={`h-5 w-5 ${
                      status.text === 'Completed' ? 'text-green-600' : 
                      status.text === 'Continue' ? 'text-orange-600' : 'text-blue-600'
                    }`} />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {getProposalTypeDescription(type)}
                </p>
                
                {proposalStatuses[type]?.started && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-700">
                        Progress: {progress.steps}
                      </span>
                      <span className="text-blue-600 font-medium">
                        {progress.percentage}%
                      </span>
                    </div>
                  </div>
                )}
                
                <Button 
                  onClick={() => onStartProposal(type)} 
                  className="bg-[#004aad] hover:bg-[#003b8e] text-white w-full" 
                  size="sm"
                >
                  {status.text === 'Completed' ? 'Edit' : status.text === 'Continue' ? 'Continue' : 'Start'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default ProposalTypePrompts;
