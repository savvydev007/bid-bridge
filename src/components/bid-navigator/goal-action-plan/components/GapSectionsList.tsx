
import React from 'react';
import { ComponentType } from 'react';
import { AnalyzedRfpData, SectionProps } from '../types';
import { KnowledgeBankDocument, UploadedDocument } from '@/contexts/bid-navigator';

interface GapSectionsListProps {
  sections: {
    id: number;
    title: string;
    component: ComponentType<SectionProps>;
  }[];
  analyzedData: AnalyzedRfpData | null;
  isGenerating: boolean;
  isAdmin: boolean;
  isLocked: boolean;
  mainDocument?: UploadedDocument | KnowledgeBankDocument | null;
  onRefreshSection?: (sectionId: string) => Promise<void>;
}

const GapSectionsList: React.FC<GapSectionsListProps> = ({
  sections,
  analyzedData,
  isGenerating,
  isAdmin,
  isLocked,
  mainDocument,
  onRefreshSection = async () => {}
}) => {
  if (!mainDocument) {
    return null;
  }

  return (
    <div className="space-y-6">
      {sections.map(({ id, title, component: SectionComponent }) => (
        <div key={id} id={`section-${id}`} className="scroll-mt-20">
          <div className="flex items-center mb-2">
            <div className="w-8 h-8 rounded-full bg-[#004aad] text-white flex items-center justify-center mr-3">
              <span className="text-sm font-medium">{id}</span>
            </div>
            <h2 className="text-xl font-bold text-[#004aad]">{title}</h2>
          </div>
          <div className="pl-11 pr-4">
            <SectionComponent
              sectionData={analyzedData}
              isLoading={isGenerating}
              canEdit={isAdmin && !isLocked}
              mainDocument={mainDocument}
              onPopulateSection={async () => onRefreshSection(`section-${id}`)}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default GapSectionsList;
