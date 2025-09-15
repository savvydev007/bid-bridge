
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { FileText, Settings, Eye } from 'lucide-react';
import ProposalSectionsSelector from './ProposalSectionsSelector';
import DocumentStyleSelector from './DocumentStyleSelector';
import CoverPageBuilder from './cover-page-builder/CoverPageBuilder';
import TOCPreview from './cover-page-builder/TOCPreview';
import { CoverPageData } from './cover-page-builder/types';

interface ProposalConfig {
  coverPage: boolean;
  tableOfContents: boolean;
  proposalSections: {
    executiveSummary: boolean;
    technicalProposal: boolean;
    costProposal: boolean;
    teamRoles: boolean;
    // deprecated/removed sections — set to false
    capabilityStatement: boolean;
    managementProposal: boolean;
    pastPerformanceProposal: boolean;
    complianceProposal: boolean;
    smallBusinessPlan: boolean;
    transitionPlan: boolean;
    pastPerformanceSection: boolean;
  };
}

interface ProposalCustomizationProps {
  onConfigChange: (config: ProposalConfig) => void;
  onCoverPageChange: (data: CoverPageData) => void;
  onStyleChange: (style: string) => void;
  initialConfig?: ProposalConfig;
  initialActiveTab?: 'sections' | 'style' | 'cover' | 'preview';
  initialDocumentStyle?: 'elegant' | 'professional' | 'standard' | 'basic';
  onActiveTabChange?: (tab: 'sections' | 'style' | 'cover' | 'preview') => void;
}

const ProposalCustomization: React.FC<ProposalCustomizationProps> = ({
  onConfigChange,
  onCoverPageChange,
  onStyleChange,
  initialConfig,
  initialActiveTab = 'sections',
  initialDocumentStyle = 'professional',
  onActiveTabChange
}) => {
  const [activeTab, setActiveTab] = useState<'sections' | 'style' | 'cover' | 'preview'>(initialActiveTab);
  const [documentStyle, setDocumentStyle] = useState<'elegant' | 'professional' | 'standard' | 'basic'>(initialDocumentStyle);
  
  const defaultConfig: ProposalConfig = {
    coverPage: true,
    tableOfContents: true,
    proposalSections: {
      executiveSummary: true,
      technicalProposal: true,
      costProposal: true,
      teamRoles: false,
      // deprecated/removed sections — set to false
      capabilityStatement: false,
      managementProposal: false,
      pastPerformanceProposal: false,
      complianceProposal: false,
      smallBusinessPlan: false,
      transitionPlan: false,
      pastPerformanceSection: false
    }
  };

  const [config, setConfig] = useState<ProposalConfig>(initialConfig || defaultConfig);

  // Update parent when tab changes
  const handleTabChange = (tab: 'sections' | 'style' | 'cover' | 'preview') => {
    setActiveTab(tab);
    onActiveTabChange?.(tab);
  };

  const handleSectionChange = (section: string, checked: boolean) => {
    const newConfig = { ...config };
    
    if (section === 'coverPage' || section === 'tableOfContents') {
      newConfig[section] = checked;
    } else {
      newConfig.proposalSections = {
        ...newConfig.proposalSections,
        [section]: checked
      };
    }
    
    setConfig(newConfig);
    onConfigChange(newConfig);
  };

  const handleStyleChange = (style: 'elegant' | 'professional' | 'standard' | 'basic') => {
    setDocumentStyle(style);
    onStyleChange(style);
  };

  const handleCoverPageUpdate = (data: CoverPageData) => {
    onCoverPageChange(data);
  };

  const resetToDefaults = () => {
    setConfig(defaultConfig);
    onConfigChange(defaultConfig);
  };

  const enabledSectionsCount = Object.values(config.proposalSections).filter(Boolean).length + 
    (config.coverPage ? 1 : 0) + (config.tableOfContents ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#004aad]">Proposal Customization</h2>
          <p className="text-gray-600 mt-1">Configure your proposal structure, styling, and content</p>
        </div>
        <Badge variant="secondary" className="bg-[#ffd700] text-[#004aad]">
          {enabledSectionsCount} Sections Selected
        </Badge>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'sections', label: 'Sections', icon: FileText },
          { id: 'style', label: 'Document Style', icon: Settings },
          { id: 'cover', label: 'Cover Page', icon: FileText }
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleTabChange(id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === id
                ? 'bg-white text-[#004aad] shadow-sm'
                : 'text-gray-600 hover:text-[#004aad]'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'sections' && (
          <div className="space-y-4">
            <ProposalSectionsSelector
              proposalSections={config.proposalSections}
              onSectionChange={handleSectionChange}
            />
            
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="h-5 w-5 text-[#004aad]" />
                  Document Structure Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-left">Cover Page</h4>
                    <p className="text-sm text-gray-600">Include a professional cover page</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.coverPage}
                    onChange={(e) => handleSectionChange('coverPage', e.target.checked)}
                    className="h-4 w-4 text-[#004aad] rounded border-gray-300"
                  />
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-left">Table of Contents</h4>
                    <p className="text-sm text-gray-600">Generate an automatic table of contents</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.tableOfContents}
                    onChange={(e) => handleSectionChange('tableOfContents', e.target.checked)}
                    className="h-4 w-4 text-[#004aad] rounded border-gray-300"
                  />
                </div>

                <Separator />
                
                <div className="flex justify-end">
                  <Button variant="outline" onClick={resetToDefaults}>
                    Reset to Defaults
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'style' && (
          <DocumentStyleSelector
            documentStyle={documentStyle}
            onStyleChange={handleStyleChange}
            onPreviewClick={() => handleTabChange('preview')}
          />
        )}

        {activeTab === 'cover' && (
          <CoverPageBuilder
            projectId="default-project"
            documentStyle={documentStyle}
            onDataChange={handleCoverPageUpdate}
          />
        )}

        {activeTab === 'preview' && (
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Eye className="h-5 w-5 text-[#004aad]" />
                Table of Contents Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <TOCPreview
                documentStyle={documentStyle}
                enabledSections={config}
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ProposalCustomization;
