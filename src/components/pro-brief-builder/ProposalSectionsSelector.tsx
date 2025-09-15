
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { FileText } from 'lucide-react';

interface ProposalSectionsSelectorProps {
  proposalSections: {
    executiveSummary: boolean;
    technicalProposal: boolean;
    costProposal: boolean;
    teamRoles: boolean;
  };
  onSectionChange: (section: string, checked: boolean) => void;
}

const ProposalSectionsSelector: React.FC<ProposalSectionsSelectorProps> = ({
  proposalSections,
  onSectionChange
}) => {
  const selectedSectionsCount = Object.values(proposalSections).filter(Boolean).length;

  const sections = [
    { key: 'executiveSummary', label: 'Executive Summary' },
    { key: 'technicalProposal', label: 'Technical Proposal' },
    { key: 'costProposal', label: 'Cost Proposal (or Pricing Proposal)' },
    { key: 'teamRoles', label: 'Team & Roles' }
  ];

  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#004aad]" />
            <CardTitle className="text-[#004aad] text-xl">Choose Proposal Sections to Include</CardTitle>
          </div>
          <Badge variant="secondary" className="bg-[#ffd700] text-[#004aad]">
            {selectedSectionsCount} Selected
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sections.map(({ key, label }) => (
            <div key={key} className="flex items-center space-x-2">
              <Checkbox
                id={key}
                checked={proposalSections[key as keyof typeof proposalSections]}
                onCheckedChange={(checked) => onSectionChange(key, checked as boolean)}
              />
              <Label htmlFor={key} className="text-sm cursor-pointer text-left">
                {label}
              </Label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProposalSectionsSelector;
