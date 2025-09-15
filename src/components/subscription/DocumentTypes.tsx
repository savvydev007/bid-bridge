
import React from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

const documentTypes = [
  "RFP (Request for Proposal)",
  "RFQ (Request for Quotation)",
  "RFI (Request for Information)",
  "RFL (Request for Lease Proposal)",
  "RFT (Request for Tender)",
  "RFV (Request for Vendor Qualification)",
  "RFD (Request for Demonstration)",
  "RFA (Request for Application)",
  "RFB (Request for Bid)",
  "RFO (Request for Offer)",
  "RFS (Request for Solution)",
  "RFPQ (Request for Pre-Qualification)",
  "RFC (Request for Concept)",
  "RFDP (Request for Detailed Proposal)",
  "RFTOP (Request for Task Order Proposal)",
  "SOW (Statement of Work)",
  "STTR (Small Business Technology Transfer Grants)"
];

const DocumentTypes: React.FC = () => {
  const isMobile = useIsMobile();
  
  return (
    <div className="mb-8 md:mb-12 mx-auto px-4">
      <h3 className="text-xl md:text-2xl font-bold text-center text-[#004aad] mb-4">
        Supported Document Types
      </h3>
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 max-w-4xl mx-auto">
        {documentTypes.map((type, index) => (
          <div 
            key={index} 
            className="bg-white rounded-lg p-2 md:p-3 flex items-center shadow-sm text-xs md:text-sm border border-gray-100 hover:border-[#007bff]/30 transition-colors"
          >
            <span className="text-[#004aad] font-semibold mr-1 md:mr-2">📌</span>
            <span>{type}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentTypes;
