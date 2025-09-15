
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, FileText, Calendar } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface PreservedProposal {
  timestamp: string;
  projectTitle: string;
  proposalStatuses: Record<string, any>;
  proposalConfig: Record<string, any>;
}

interface CompletedProposalsListProps {
  projectId: string;
  onViewProposal: (proposalType: string) => void;
}

const CompletedProposalsList: React.FC<CompletedProposalsListProps> = ({
  projectId,
  onViewProposal
}) => {
  const [preservedProposals, setPreservedProposals] = useState<PreservedProposal[]>([]);

  useEffect(() => {
    // Load preserved proposals from localStorage
    const loadPreservedProposals = () => {
      const preservedKey = `preserved-proposals-${projectId}`;
      const stored = localStorage.getItem(preservedKey);
      
      if (stored) {
        try {
          const data = JSON.parse(stored);
          setPreservedProposals([data]); // For now, we store one set per project
        } catch (error) {
          console.error('Error loading preserved proposals:', error);
        }
      }
    };

    loadPreservedProposals();
  }, [projectId]);

  const formatProposalType = (type: string) => {
    return type
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  if (preservedProposals.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 space-y-4">
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-[#004aad] mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Completed Proposal Packages
        </h3>
        
        {preservedProposals.map((proposal, index) => {
          const completedSections = Object.entries(proposal.proposalStatuses)
            .filter(([_, status]: [string, any]) => status.completed);
          
          return (
            <Card key={index} className="border border-gray-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-[#004aad] flex items-center justify-between">
                  <span>{proposal.projectTitle}</span>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="h-4 w-4" />
                    {formatDistanceToNow(new Date(proposal.timestamp), { addSuffix: true })}
                  </div>
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    {completedSections.length} completed section{completedSections.length !== 1 ? 's' : ''}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {completedSections.map(([proposalType, _]) => (
                      <div key={proposalType} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm font-medium">
                          {formatProposalType(proposalType)}
                        </span>
                        <Button
                          onClick={() => onViewProposal(proposalType)}
                          variant="outline"
                          size="sm"
                          className="text-xs border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default CompletedProposalsList;
