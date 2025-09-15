
import React, { useState, useMemo } from 'react';
import { TabsContent } from '@/components/ui/tabs';
import TemplatePreviewDialog from './TemplatePreviewDialog';
import TemplateCard from './TemplateCard';

interface TemplatesTabProps {
  searchQuery: string;
}

const TemplatesTab: React.FC<TemplatesTabProps> = ({ searchQuery }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const templates = [{
    id: '1',
    title: 'Rapid Bid Prep – Urban Landscaping Contract',
    summary: 'A city RFP with a short deadline of 7 calendar days requiring rapid proposal preparation under time pressure.',
    description: 'A city RFP was released unexpectedly with a short deadline of 7 calendar days. Your team must prepare a competitive proposal under intense time pressure, with limited prior notice.',
    type: 'Deadline',
    difficulty: 'Intermediate',
    industry: '561730 – Landscaping Services',
    solicitationType: 'RFP',
    issuingAgency: 'City of Grand Lakes Parks Department',
    solicitation_number: 'RFP-2024-GLPD-037',
    contractValue: '$175,000',
    submissionDeadline: '07/12/2024',
    leadName: 'Marcus Fields',
    leadTitle: 'Proposal Manager',
    contactEmail: 'mfields@greenscapeco.com',
    challenges: ['Short proposal timeline', 'Limited team availability', 'Missing historical pricing data'],
    expectedOutcomes: ['Submit full proposal by deadline', 'Avoid proposal errors under pressure', 'Improve document turnaround process'],
    mitigationPlan: ['Use BIDBridgeVen™ ProBrief Builder for rapid draft generation', 'Reuse past proposal content where applicable', 'Assign extra hours to proposal lead and set 48-hour internal review cycle', 'Flag unanswered sections early and delegate'],
    tags: ['Time Constraints', 'Team Bandwidth', 'Document Accuracy']
  }, {
    id: '2',
    title: 'Federal IT Security Assessment',
    summary: 'Navigate complex cybersecurity compliance requirements for a federal agency contract.',
    description: 'A federal agency requires comprehensive cybersecurity assessment services with strict compliance requirements including FedRAMP, FISMA, and NIST frameworks.',
    type: 'Compliance',
    difficulty: 'Expert',
    industry: '541512 – Computer Systems Design Services',
    solicitationType: 'RFP',
    issuingAgency: 'Department of Homeland Security',
    solicitation_number: 'RFP-2024-DHS-142',
    contractValue: '$2,850,000',
    submissionDeadline: '08/15/2024',
    leadName: 'Sarah Chen',
    leadTitle: 'Cybersecurity Director',
    contactEmail: 'schen@securetech.com',
    challenges: ['Complex compliance framework requirements', 'Multiple security clearance levels needed', 'Extensive documentation requirements', 'Past performance validation'],
    expectedOutcomes: ['Meet all compliance certification requirements', 'Demonstrate technical capability depth', 'Establish federal contracting relationship'],
    mitigationPlan: ['Engage compliance specialist early in process', 'Map existing certifications to requirements', 'Partner with cleared personnel staffing firm', 'Create compliance matrix tracking system'],
    tags: ['Federal Compliance', 'Security Clearance', 'Technical Depth']
  }, {
    id: '3',
    title: 'Construction Project Budget Crisis',
    summary: 'Handle pricing challenges when material costs fluctuate during the proposal period.',
    description: 'A major construction RFP where material costs are experiencing significant volatility, requiring strategic pricing approaches and risk mitigation.',
    type: 'Budget',
    difficulty: 'Intermediate',
    industry: '236220 – Commercial Building Construction',
    solicitationType: 'IFB',
    issuingAgency: 'State Department of Transportation',
    solicitation_number: 'IFB-2024-DOT-089',
    contractValue: '$12,500,000',
    submissionDeadline: '09/30/2024',
    leadName: 'Mike Rodriguez',
    leadTitle: 'Project Estimator',
    contactEmail: 'mrodriguez@buildright.com',
    challenges: ['Volatile material pricing (steel, concrete)', 'Supply chain uncertainty', 'Multi-year project timeline', 'Fixed-price contract requirement'],
    expectedOutcomes: ['Submit competitive yet profitable bid', 'Establish supplier partnerships', 'Create contingency planning framework'],
    mitigationPlan: ['Lock in supplier quotes with extended validity', 'Build escalation clauses where permitted', 'Create tiered pricing scenarios', 'Engage procurement specialist for risk assessment'],
    tags: ['Budget Management', 'Risk Assessment', 'Supply Chain']
  }, {
    id: '4',
    title: 'Healthcare Staffing Shortage Response',
    summary: 'Address staffing requirements when qualified personnel are in high demand and short supply.',
    description: 'A healthcare facility management contract requiring specialized staff during a period of industry-wide personnel shortages.',
    type: 'Staffing',
    difficulty: 'Expert',
    industry: '561210 – Facilities Support Services',
    solicitationType: 'RFP',
    issuingAgency: 'Regional Medical Center Authority',
    solicitation_number: 'RFP-2024-RMCA-203',
    contractValue: '$3,200,000',
    submissionDeadline: '10/22/2024',
    leadName: 'Jennifer Walsh',
    leadTitle: 'Healthcare Operations Manager',
    contactEmail: 'jwalsh@healthservices.com',
    challenges: ['Industry-wide staffing shortages', 'Specialized certification requirements', '24/7 coverage requirements', 'High turnover risk'],
    expectedOutcomes: ['Secure qualified staff commitments', 'Demonstrate retention strategies', 'Establish recruitment pipeline'],
    mitigationPlan: ['Partner with healthcare staffing agencies', 'Offer competitive compensation packages', 'Create staff development and retention programs', 'Implement cross-training initiatives'],
    tags: ['Human Resources', 'Healthcare', 'Retention Strategy']
  }, {
    id: '5',
    title: 'Technology Scope Expansion Challenge',
    summary: 'Manage proposal adjustments when the client expands technical requirements mid-process.',
    description: 'An enterprise software implementation RFP where the client significantly expanded the technical scope during the question and answer period.',
    type: 'Scope',
    difficulty: 'Intermediate',
    industry: '541511 – Custom Computer Programming Services',
    solicitationType: 'RFP',
    issuingAgency: 'City of Metro Valley',
    solicitation_number: 'RFP-2024-MV-156',
    contractValue: '$1,750,000',
    submissionDeadline: '11/08/2024',
    leadName: 'David Kim',
    leadTitle: 'Solutions Architect',
    contactEmail: 'dkim@techsolutions.com',
    challenges: ['Expanded technical scope mid-process', 'Integration with legacy systems', 'Compressed implementation timeline', 'Budget constraints'],
    expectedOutcomes: ['Accommodate expanded scope professionally', 'Maintain competitive pricing', 'Demonstrate technical flexibility'],
    mitigationPlan: ['Conduct rapid technical assessment of new requirements', 'Negotiate phased implementation approach', 'Leverage existing development frameworks', 'Present alternative technical solutions'],
    tags: ['Scope Management', 'Technical Adaptation', 'Change Management']
  }];

  const filteredTemplates = useMemo(() => {
    if (!searchQuery.trim()) return templates;
    
    const query = searchQuery.toLowerCase();
    return templates.filter(template => 
      template.title.toLowerCase().includes(query) ||
      template.summary.toLowerCase().includes(query) ||
      template.description.toLowerCase().includes(query) ||
      template.type.toLowerCase().includes(query) ||
      template.industry.toLowerCase().includes(query) ||
      template.issuingAgency.toLowerCase().includes(query) ||
      template.challenges.some(challenge => challenge.toLowerCase().includes(query)) ||
      template.expectedOutcomes.some(outcome => outcome.toLowerCase().includes(query)) ||
      template.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }, [templates, searchQuery]);

  const handlePreview = (template: any) => {
    setSelectedTemplate(template);
    setIsPreviewOpen(true);
  };

  return (
    <TabsContent value="templates" className="space-y-4">
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No templates found matching "{searchQuery}"</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTemplates.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
              onPreview={() => handlePreview(template)}
              layout="horizontal"
            />
          ))}
        </div>
      )}

      {selectedTemplate && (
        <TemplatePreviewDialog 
          template={selectedTemplate} 
          isOpen={isPreviewOpen} 
          onClose={() => setIsPreviewOpen(false)} 
        />
      )}
    </TabsContent>
  );
};

export default TemplatesTab;
