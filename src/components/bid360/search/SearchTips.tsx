
import React from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp, Search, Code, MapPin, Users, Calendar, DollarSign, SortDesc, Building } from "lucide-react";

interface SearchTipsProps {
  className?: string;
}

const SearchTips: React.FC<SearchTipsProps> = ({
  className
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  return (
    <div className={`mt-5 ${className}`}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
        <CollapsibleTrigger className="flex items-center justify-center w-full gap-2 py-2 text-sm font-medium text-[#004aad] hover:text-[#003a8d] transition-colors rounded-md hover:bg-blue-50">
          <span className="text-[#ffd700]">💡</span>
          <span className="font-semibold">Search Tips</span>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-3 animate-slideUp">
          <Card className="bg-[#D3E4FD] border-none shadow-sm rounded-lg overflow-hidden">
            <CardContent className="p-5 bg-blue-50">
              <div className="grid grid-cols-1 gap-6">
                {/* Search Tip Item 1 */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <Search className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Use Specific Keywords</h4>
                    <p className="text-sm text-gray-600 mt-1">Try item names, services, or specifics — like "cybersecurity audit," "landscaping," or "translation services."</p>
                  </div>
                </div>
                
                {/* Agency Search Tip */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Smart Agency Name Search</h4>
                    <p className="text-sm text-gray-600 mt-1">Our search recognizes both abbreviations (DoD, NASA, HHS) and full names ("Department of Defense"). Try either format!</p>
                  </div>
                </div>
                
                {/* Search Tip Item 2 */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <Code className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Search by NAICS Code</h4>
                    <p className="text-sm text-gray-600 mt-1">Using industry-specific NAICS codes (like 541511 for IT) helps find relevant awards in your sector.</p>
                  </div>
                </div>
                
                {/* Search Tip Item 3 */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Specify Location</h4>
                    <p className="text-sm text-gray-600 mt-1">Filter by city, state, or ZIP to find opportunities in your target region or where you have a competitive advantage.</p>
                  </div>
                </div>
                
                {/* Search Tip Item 4 */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Research Recipient Types</h4>
                    <p className="text-sm text-gray-600 mt-1">See which types of businesses are winning awards to understand the competitive landscape.</p>
                  </div>
                </div>
                
                {/* Calendar Tip */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Easy Date Range Selection</h4>
                    <p className="text-sm text-gray-600 mt-1">Use the improved date picker with year/month dropdowns to quickly navigate to specific time periods for more targeted results.</p>
                  </div>
                </div>
                
                {/* Search Tip Item 6 */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Use Award Amounts</h4>
                    <p className="text-sm text-gray-600 mt-1">Set minimum and maximum amounts to find contracts that match your business capacity and pricing strategy.</p>
                  </div>
                </div>
                
                {/* Search Tip Item 7 */}
                <div className="flex items-start">
                  <div className="rounded-md p-2 mr-4 flex-shrink-0 bg-[#004aad] text-white w-12 h-12 flex items-center justify-center">
                    <SortDesc className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-gray-800">Sort Strategically</h4>
                    <p className="text-sm text-gray-600 mt-1">Sort by different criteria like date or amount to uncover patterns in how contracts are awarded.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

export default SearchTips;
