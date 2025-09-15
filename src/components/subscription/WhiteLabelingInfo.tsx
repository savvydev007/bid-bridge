
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const WhiteLabelingInfo: React.FC = () => {
  const isMobile = useIsMobile();
  
  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-8 md:mb-12 mx-4">
      <h2 className="text-xl md:text-2xl font-bold text-[#004aad] mb-3 md:mb-4">What is White Labeling?</h2>
      <p className="mb-4 text-sm md:text-base">
        White Labeling allows organizations to fully brand BIDBridgeVen™ as their own platform. 
        With a Professional License Plan, companies can customize the interface with their own 
        logo, colors, and branding elements.
      </p>
      
      <h3 className="text-lg md:text-xl font-semibold text-[#004aad] mb-2">Who is White Labeling Best For?</h3>
      <ul className="space-y-2 text-sm md:text-base">
        <li className="flex items-start">
          <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
          <span>Government Agencies & Procurement Teams managing multiple vendors</span>
        </li>
        <li className="flex items-start">
          <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
          <span>Consulting Firms offering bid preparation as a service</span>
        </li>
        <li className="flex items-start">
          <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
          <span>Large Enterprises handling internal procurement at scale</span>
        </li>
      </ul>
    </div>
  );
};

export default WhiteLabelingInfo;
