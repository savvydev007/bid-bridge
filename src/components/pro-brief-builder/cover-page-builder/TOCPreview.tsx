
import React from 'react';
import ElegantTOCStyle from './toc-styles/ElegantTOCStyle';
import ProfessionalTOCStyle from './toc-styles/ProfessionalTOCStyle';
import StandardTOCStyle from './toc-styles/StandardTOCStyle';
import BasicTOCStyle from './toc-styles/BasicTOCStyle';

interface TOCPreviewProps {
  documentStyle: 'elegant' | 'professional' | 'standard' | 'basic';
  enabledSections: {
    coverPage: boolean;
    tableOfContents: boolean;
    proposalSections: {
      executiveSummary: boolean;
      technicalProposal: boolean;
      costProposal: boolean;
      capabilityStatement: boolean;
      managementProposal: boolean;
      pastPerformanceProposal: boolean;
      complianceProposal: boolean;
      smallBusinessPlan: boolean;
      transitionPlan: boolean;
      pastPerformanceSection: boolean;
    };
  };
}

const TOCPreview: React.FC<TOCPreviewProps> = ({
  documentStyle,
  enabledSections
}) => {
  // Define section mappings
  const sectionMappings = [
    { key: 'coverPage', label: 'Cover Page', enabled: enabledSections.coverPage },
    { key: 'tableOfContents', label: 'Table of Contents', enabled: enabledSections.tableOfContents },
    { key: 'executiveSummary', label: 'Executive Summary', enabled: enabledSections.proposalSections.executiveSummary },
    { key: 'technicalProposal', label: 'Technical Proposal', enabled: enabledSections.proposalSections.technicalProposal },
    { key: 'costProposal', label: 'Cost Proposal', enabled: enabledSections.proposalSections.costProposal },
    { key: 'capabilityStatement', label: 'Capability Statement', enabled: enabledSections.proposalSections.capabilityStatement },
    { key: 'managementProposal', label: 'Management Proposal', enabled: enabledSections.proposalSections.managementProposal },
    { key: 'pastPerformanceProposal', label: 'Past Performance Proposal', enabled: enabledSections.proposalSections.pastPerformanceProposal },
    { key: 'complianceProposal', label: 'Compliance Proposal', enabled: enabledSections.proposalSections.complianceProposal },
    { key: 'smallBusinessPlan', label: 'Small Business Subcontracting Plan', enabled: enabledSections.proposalSections.smallBusinessPlan },
    { key: 'transitionPlan', label: 'Transition Plan', enabled: enabledSections.proposalSections.transitionPlan },
    { key: 'pastPerformanceSection', label: 'Past Performance Section', enabled: enabledSections.proposalSections.pastPerformanceSection },
  ];

  // Filter only enabled sections
  const enabledSectionsList = sectionMappings.filter(section => section.enabled);

  // Render the appropriate style
  const renderStyleContent = () => {
    switch (documentStyle) {
      case 'elegant':
        return <ElegantTOCStyle enabledSections={enabledSectionsList} />;
      case 'professional':
        return <ProfessionalTOCStyle enabledSections={enabledSectionsList} />;
      case 'standard':
        return <StandardTOCStyle enabledSections={enabledSectionsList} />;
      case 'basic':
        return <BasicTOCStyle enabledSections={enabledSectionsList} />;
      default:
        return <ProfessionalTOCStyle enabledSections={enabledSectionsList} />;
    }
  };

  return (
    <div className="space-y-4">
      {renderStyleContent()}
      
      {/* Style indicator */}
      <div className="text-center text-xs text-gray-600">
        Preview: {documentStyle.charAt(0).toUpperCase() + documentStyle.slice(1)} Style Table of Contents
      </div>
    </div>
  );
};

export default TOCPreview;
