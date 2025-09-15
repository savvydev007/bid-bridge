
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { FileText, Users, Building2, ClipboardList, FormInput, Paperclip, Archive, Package } from 'lucide-react';

interface RPTDRDisplayProps {
  data: {
    solicitationNumber?: string;
    issuingAgency?: string;
    submissionInstructions?: string[];
    proposalStructure?: string[];
    scopeOfWork?: string[];
  };
}

const RPTDRDisplay: React.FC<RPTDRDisplayProps> = ({ data }) => {
  const sections = [
    {
      title: 'Solicitation Number',
      icon: Building2,
      items: data.solicitationNumber ? [data.solicitationNumber] : [],
      color: 'text-green-600'
    },
    {
      title: 'Issuing Agency',
      icon: Building2,
      items: data.issuingAgency ? [data.issuingAgency] : [],
      color: 'text-blue-600'
    },
    {
      title: 'Submission Instructions / Technical Formatting Rules',
      icon: ClipboardList,
      items: data.submissionInstructions || [],
      color: 'text-orange-600'
    },
    {
      title: 'Proposal Types & Volume Structure',
      icon: FormInput,
      items: data.proposalStructure || [],
      color: 'text-purple-600'
    },
    {
      title: 'Scope of Work / Deliverables',
      icon: FileText,
      items: data.scopeOfWork || [],
      color: 'text-indigo-600'
    }
  ];

  // Safely calculate total items with null checks
  const totalItems = sections.reduce((total, section) => {
    const itemsLength = section.items ? section.items.length : 0;
    return total + itemsLength;
  }, 0);

  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
        <div className="flex items-center justify-between">
          <CardTitle className="text-[#004aad] text-xl">
            Required Proposal Types & Detail Recommendations
          </CardTitle>
          <Badge variant="secondary" className="bg-[#ffd700] text-[#004aad]">
            {totalItems} Total Requirements
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <ScrollArea className="h-96">
          <div className="space-y-1">
            {sections.map((section, index) => (
              <div 
                key={index} 
                className={`border-b border-gray-100 last:border-b-0 py-3 ${
                  index % 2 === 0 ? 'bg-gray-50/30' : 'bg-white'
                }`}
              >
                {/* Section Header with Icon and Count */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <section.icon className={`h-4 w-4 ${section.color}`} />
                    <h3 className={`font-semibold text-sm ${section.color}`}>
                      {section.title}
                    </h3>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {section.items ? section.items.length : 0}
                  </Badge>
                </div>
                
                {/* Section Content */}
                <div className="ml-6">
                  {section.items && section.items.length > 0 ? (
                    <ul className="space-y-1">
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-xs text-gray-700 flex items-start">
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                          <span className="leading-relaxed text-base text-left text-zinc-950">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-gray-500 italic ml-3.5 text-left">
                      No items found for this section
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-medium text-[#004aad] mb-2 text-lg text-left">Next Steps</h3>
          <p className="text-base text-gray-700 text-left">
            Review the extracted requirements above. These will form the foundation of your proposal structure. 
            You can now proceed to build section-by-section responses using our TurboTax-style interface.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default RPTDRDisplay;
