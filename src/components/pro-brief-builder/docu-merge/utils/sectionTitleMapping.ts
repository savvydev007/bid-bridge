
// Mapping function to convert proposalType keys to proper display names
export const getSectionDisplayTitle = (proposalType: string): string => {
  const titleMapping: Record<string, string> = {
    executiveSummary: 'Executive Summary',
    technicalProposal: 'Technical Proposal',
    managementProposal: 'Management Proposal',
    pastPerformanceProposal: 'Past Performance Proposal',
    pastPerformanceSection: 'Past Performance Section',
    costProposal: 'Cost Proposal',
    capabilityStatement: 'Capability Statement',
    complianceProposal: 'Compliance Proposal',
    smallBusinessPlan: 'Small Business Plan',
    transitionPlan: 'Transition Plan'
  };

  return titleMapping[proposalType] || proposalType
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
};
