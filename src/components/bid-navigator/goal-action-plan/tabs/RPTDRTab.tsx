
import React from 'react';
import { ResizablePanelGroup, ResizablePanel } from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { generateGapSectionPDF } from '../utils/gapPdfGenerator';
import { toast } from 'sonner';

interface RPTDRTabProps {
  extractedData: any | null;
  isMobile: boolean;
}

interface InfoCardProps {
  title: string;
  items: string[];
  height?: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, items }) => {
  return (
    <div key={title}>
      <h3 className="text-lg font-semibold text-[#004aad] mb-3">{title}</h3>
      <div className="flex flex-col gap-4">
        {items.map((item, index) => (
          <div key={index} className="p-4 bg-[#f8faff] rounded-lg border border-[#e0e9f7] mb-0">
            <h3 className="font-medium text-[#004aad] mb-3">{item.split(':')?.[0]}</h3>
            <div className="text-sm text-black">
              <span>
                <div className="text-base">
                  {item.split(':').slice(1).join(':').split('\n').map((line, index) => (
                    <div key={index} style={{ marginLeft: index > 0 ? '20px' : 0 }}>
                      {line.startsWith('# Source:') ? (
                        <p className="text-xs font-semibold text-purple-900">
                          {line}
                        </p>
                      ) : (
                        line
                      )}
                    </div>
                  ))}
                </div>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const RPTDRTab: React.FC<RPTDRTabProps> = ({ extractedData, isMobile }) => {
  const categories = [
    { key: 'contactInformation', subkey: 'data', title: "Contact Information" },
    { key: 'locationServiceArea', subkey: 'data', title: "Location / Service Area" },
    { key: 'importantDates', subkey: 'data', title: "Important Dates and Timeline" },
    { key: 'submissionRules', subkey: 'data', title: "Submission Instructions / Technical Formatting Rules" },
    { key: 'evaluationCriteria', subkey: 'data', title: "Evaluation Criteria" },
    { key: 'proposalStructure', subkey: 'data', title: "Proposal Types & Volume Structure" },
    { key: 'requiredForms', subkey: 'data', title: "Required Forms to Complete" },
    { key: 'scopeOfWork', subkey: 'data', title: "Scope of Work / Deliverables" },
    { key: 'solicitationAttachments', subkey: 'data', title: "List of Solicitation Attachments, Forms to Review and Complete" },
    { key: 'pastPerformance', subkey: 'data', title: "Past Performance & References" },
    { key: 'attachmentsAndExhibits', subkey: 'data', title: "Attachments & Exhibits Included in the Solicitation" },
    { key: 'packagingAndLabeling', subkey: 'data', title: "Packaging and Labeling Instructions" },
  ];

  const handlePrintToPDF = () => {
    if (!extractedData) {
      toast.error('No data available to generate PDF');
      return;
    }

    try {
      // Compile all category data for PDF
      const compiledData: any = {};
      categories.forEach(({ key, subkey, title }) => {
        const data = extractedData[key];
        if (data?.[subkey] && data[subkey].length > 0) {
          compiledData[title] = data[subkey];
        }
      });

      const pdf = generateGapSectionPDF({
        sectionTitle: 'Required Proposal Types, Details, and Requirements',
        data: compiledData
      });
      const fileName = `RPTDR_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      toast.success('PDF generated successfully!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
    }
  };

  if (!extractedData) {
    return null;
  }

  const content = (
    <div className="space-y-6">
      {/* Required Proposal Types, Details, and Requirements Section */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-[#004aad] text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-medium">Required Proposal Types, Details, and Requirements</h2>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handlePrintToPDF}
            className="text-white border-white hover:bg-blue-700"
          >
            <FileText className="h-4 w-4 mr-2" />
            Print to PDF
          </Button>
        </div>
        <ScrollArea className="h-[calc(100vh-50px)]">
          <div className="p-6">
            <div className="mb-6">
              <h3 className="font-medium text-[#004aad] mb-2">Content-Purpose:</h3>
              <p className="text-black text-left">
                This section identifies exactly which proposal types and components are required, pulling directly from the RFP to guide a complete, compliant response.
              </p>
            </div>
            
            <div className="mb-8">
              <h3 className="font-medium text-[#004aad] mb-2">Why It Matters:</h3>
              <p className="text-black text-left">
                It removes guesswork and prevents disqualification by clearly showing what needs to be submitted, how it should be labeled, and what each proposal must include.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              {categories.map(({ key, subkey, title }) => {
                const data = extractedData[key];
                return data?.[subkey] && data[subkey].length > 0 ? (
                  <InfoCard
                    key={key}
                    title={title}
                    items={data[subkey]}
                  />
                ) : null;
              })}
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );

  if (isMobile) {
    return <div className="space-y-6">{content}</div>;
  }

  return (
    <ResizablePanelGroup direction="horizontal" className="min-h-[600px] rounded-lg border">
      <ResizablePanel defaultSize={100} minSize={30} className="bg-white overflow-auto">
        {content}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export default RPTDRTab;
