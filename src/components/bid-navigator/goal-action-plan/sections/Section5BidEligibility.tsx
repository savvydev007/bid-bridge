import React, { useState } from 'react';
import { GapSectionBase } from './GapSectionBase';
import { GapSectionProps } from './types';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Award, 
  Building2, 
  Shield, 
  Briefcase, 
  BadgeCheck,
  Tag
} from 'lucide-react';

export const Section5BidEligibility: React.FC<GapSectionProps> = ({ 
  sectionData,
  isLoading = false
}) => {
  const [viewMode, setViewMode] = useState<'structured' | 'text'>('structured');
  
  // Format bid eligibility requirements for text view
  const formatBidEligibility = () => {
    if (!sectionData?.bidEligibility || sectionData.bidEligibility.length === 0) {
      return null;
    }
    
    return sectionData.bidEligibility
      .map((item: any) => {
        return `Category: ${item.category || 'N/A'}
Requirement: ${item.requirement || 'N/A'}
${item.eligibility ? `Eligibility: ${item.eligibility}` : ''}
${item.notes ? `Notes: ${item.notes}` : ''}
${item.status ? `Status: ${item.status}` : ''}`;
      })
      .join('\n\n');
  };
  
  // Group eligibility items by category
  const getBusinessTypeRequirements = () => {
    if (!sectionData?.bidEligibility) return [];
    return sectionData.bidEligibility.filter((item: any) => 
      (item.category || '').toLowerCase().includes('business') || 
      (item.category || '').toLowerCase().includes('size') ||
      (item.category || '').toLowerCase().includes('socioeconomic') ||
      (item.category || '').toLowerCase().includes('small')
    );
  };
  
  const getExperienceRequirements = () => {
    if (!sectionData?.bidEligibility) return [];
    return sectionData.bidEligibility.filter((item: any) => 
      (item.category || '').toLowerCase().includes('experience') || 
      (item.category || '').toLowerCase().includes('past performance') ||
      (item.category || '').toLowerCase().includes('track record')
    );
  };
  
  const getFinancialRequirements = () => {
    if (!sectionData?.bidEligibility) return [];
    return sectionData.bidEligibility.filter((item: any) => 
      (item.category || '').toLowerCase().includes('financial') || 
      (item.category || '').toLowerCase().includes('insurance') ||
      (item.category || '').toLowerCase().includes('bonding') ||
      (item.category || '').toLowerCase().includes('bond')
    );
  };
  
  const getCertificationRequirements = () => {
    if (!sectionData?.bidEligibility) return [];
    return sectionData.bidEligibility.filter((item: any) => 
      (item.category || '').toLowerCase().includes('certification') || 
      (item.category || '').toLowerCase().includes('license') ||
      (item.category || '').toLowerCase().includes('clearance')
    );
  };
  
  const businessTypeRequirements = getBusinessTypeRequirements();
  const experienceRequirements = getExperienceRequirements();
  const financialRequirements = getFinancialRequirements();
  const certificationRequirements = getCertificationRequirements();
  
  // Structured view of the bid eligibility
  const renderStructuredView = () => {
    if (!sectionData?.bidEligibility || sectionData.bidEligibility.length === 0) {
      return (
        <div className="text-center p-4 text-gray-500 italic">
          No bid eligibility information available.
        </div>
      );
    }
    
    return (
      <div className="space-y-6">
        {/* Business Type Requirements */}
        <Card className="border-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start mb-4">
              <Building2 className="h-5 w-5 mr-2 text-[#004aad]" />
              <h3 className="text-md font-semibold text-[#004aad]">Business Classification & Size</h3>
            </div>
            
            {businessTypeRequirements.length > 0 ? (
              <div className="pl-7 space-y-3">
                {businessTypeRequirements.map((item: any) => (
                  <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                    <div className="flex items-center">
                      <Tag className="h-4 w-4 mr-1 text-[#007bff]" />
                      <span className="text-sm font-medium">{item.requirement}</span>
                    </div>
                    <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="pl-7 text-sm text-gray-500 italic">No business classification requirements specified.</p>
            )}
          </CardContent>
        </Card>
        
        {/* Experience Requirements */}
        <Card className="border-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start mb-4">
              <Briefcase className="h-5 w-5 mr-2 text-[#004aad]" />
              <h3 className="text-md font-semibold text-[#004aad]">Experience & Past Performance</h3>
            </div>
            
            {experienceRequirements.length > 0 ? (
              <div className="pl-7 space-y-3">
                {experienceRequirements.map((item: any) => (
                  <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1 text-[#007bff]" />
                      <span className="text-sm font-medium">{item.requirement}</span>
                    </div>
                    <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="pl-7 text-sm text-gray-500 italic">No experience requirements specified.</p>
            )}
          </CardContent>
        </Card>
        
        {/* Financial Requirements */}
        <Card className="border-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start mb-4">
              <Shield className="h-5 w-5 mr-2 text-[#004aad]" />
              <h3 className="text-md font-semibold text-[#004aad]">Financial & Insurance Requirements</h3>
            </div>
            
            {financialRequirements.length > 0 ? (
              <div className="pl-7 space-y-3">
                {financialRequirements.map((item: any) => (
                  <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                    <div className="text-sm font-medium">{item.requirement}</div>
                    <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="pl-7 text-sm text-gray-500 italic">No financial requirements specified.</p>
            )}
          </CardContent>
        </Card>
        
        {/* Certification Requirements */}
        <Card className="border-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start mb-4">
              <BadgeCheck className="h-5 w-5 mr-2 text-[#004aad]" />
              <h3 className="text-md font-semibold text-[#004aad]">Certifications & Licensing</h3>
            </div>
            
            {certificationRequirements.length > 0 ? (
              <div className="pl-7 space-y-3">
                {certificationRequirements.map((item: any) => (
                  <div key={item.id} className="border-l-2 border-blue-100 pl-3">
                    <div className="text-sm font-medium">{item.requirement}</div>
                    <p className="text-sm mt-1 text-gray-600">{item.details}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="pl-7 text-sm text-gray-500 italic">No certification requirements specified.</p>
            )}
          </CardContent>
        </Card>
        
        {/* Other Requirements */}
        {sectionData.bidEligibility.length > (
          businessTypeRequirements.length + 
          experienceRequirements.length + 
          financialRequirements.length + 
          certificationRequirements.length
        ) && (
          <Accordion type="single" collapsible className="border rounded-md">
            <AccordionItem value="additional-info">
              <AccordionTrigger className="px-4 py-2 text-sm font-medium">
                Additional Eligibility Requirements
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-3">
                  {sectionData.bidEligibility
                    .filter((item: any) => 
                      !businessTypeRequirements.find(b => b.id === item.id) && 
                      !experienceRequirements.find(e => e.id === item.id) &&
                      !financialRequirements.find(f => f.id === item.id) &&
                      !certificationRequirements.find(c => c.id === item.id)
                    )
                    .map((item: any) => (
                      <div key={item.id} className="border-l-2 border-gray-200 pl-3 py-1">
                        <div className="text-sm font-medium">{item.category}</div>
                        <p className="text-sm">{item.requirement}</p>
                        {item.details && item.details !== item.requirement && (
                          <p className="text-sm text-gray-600 mt-1">{item.details}</p>
                        )}
                      </div>
                    ))
                  }
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </div>
    );
  };

  return (
    <GapSectionBase
      title="Bid Eligibility & Vendor Requirements"
      sectionNumber={5}
      customContent={
        <>
          <div className="flex justify-end space-x-2 mb-4">
            <Button 
              variant={viewMode === 'structured' ? "default" : "outline"} 
              size="sm"
              onClick={() => setViewMode('structured')}
              className="text-xs"
            >
              Structured View
            </Button>
            <Button 
              variant={viewMode === 'text' ? "default" : "outline"} 
              size="sm"
              onClick={() => setViewMode('text')}
              className="text-xs"
            >
              Text View
            </Button>
          </div>
          
          {viewMode === 'structured' ? (
            renderStructuredView()
          ) : (
            <div className="whitespace-pre-line bg-gray-50 p-4 rounded border text-sm">
              {formatBidEligibility() || "No bid eligibility information available."}
            </div>
          )}
        </>
      }
      isLoading={isLoading}
    />
  );
};
