
import React from 'react';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';
import { useIsMobile } from '@/hooks/use-mobile';

const documentTypes = [
  { type: "RFP", name: "Request for Proposal", desc: "Formal document soliciting proposals from potential suppliers" },
  { type: "RFQ", name: "Request for Quotation", desc: "Document used to invite vendors to submit price quotes" },
  { type: "RFI", name: "Request for Information", desc: "Initial information gathering document to learn about capabilities" },
  { type: "RFL", name: "Request for Lease Proposal", desc: "Document for soliciting lease arrangements" },
  { type: "RFT", name: "Request for Tender", desc: "Formal invitation for suppliers to submit competitive bids" },
  { type: "RFV", name: "Request for Vendor Qualification", desc: "Process to verify vendor capabilities" },
  { type: "RFD", name: "Request for Demonstration", desc: "Document requesting product/service demonstrations" },
  { type: "RFA", name: "Request for Application", desc: "Used for acquiring specific applications or services" },
  { type: "RFB", name: "Request for Bid", desc: "Structured request for sealed competitive pricing" },
  { type: "RFO", name: "Request for Offer", desc: "Document requesting formal offers from suppliers" },
  { type: "RFS", name: "Request for Solution", desc: "Document seeking comprehensive solutions to problems" },
  { type: "RFPQ", name: "Request for Pre-Qualification", desc: "Process to shortlist qualified vendors" },
  { type: "RFC", name: "Request for Concept", desc: "Document soliciting conceptual approaches" },
  { type: "RFDP", name: "Request for Detailed Proposal", desc: "Request for comprehensive proposal details" },
  { type: "RFTOP", name: "Request for Task Order Proposal", desc: "Document for specific contract task orders" },
  { type: "SOW", name: "Statement of Work", desc: "Detailed description of work requirements" },
  { type: "STTR", name: "Small Business Technology Transfer Grants", desc: "Federal R&D funding opportunity" }
];

const DocumentTypesPage = () => {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <main className="flex-grow mt-24">
        <div className="container px-4 py-12 mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-[#004aad] mb-4">
              Supported Document Types
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-[#004aad] mb-8">
              BIDBridgeVen supports a wide range of government solicitation document types, helping you respond effectively to any opportunity.
            </p>
          </div>

          <div className="relative mb-16">
            <div className="absolute inset-0 bg-[#004aad] transform -skew-y-2 z-0"></div>
            <div className="relative z-10 py-16 px-4">
              <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {documentTypes.slice(0, 6).map((doc, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                    <div className="flex items-center mb-4">
                      <span className="bg-[#007bff] text-white p-2 rounded-md mr-3">📌</span>
                      <h3 className="text-xl font-bold text-[#004aad]">{doc.type}</h3>
                    </div>
                    <p className="text-sm text-gray-700 font-medium mb-2">{doc.name}</p>
                    <p className="text-xs text-gray-600">{doc.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
            {documentTypes.slice(6).map((doc, index) => (
              <div key={index} className="bg-white border border-gray-100 rounded-lg p-4 hover:border-[#007bff]/30 transition-colors">
                <div className="flex items-center mb-2">
                  <span className="text-[#004aad] font-semibold mr-2">📌</span>
                  <h3 className="font-semibold text-[#004aad]">{doc.type}</h3>
                </div>
                <p className="text-sm text-gray-700">{doc.name}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-gray-100 rounded-xl p-8 my-8 text-center max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#004aad]">
              Process Any Document Type With Ease
            </h2>
            
            <p className="text-lg mb-8 max-w-3xl mx-auto text-gray-700">
              Our AI-powered system can analyze and process all standard government solicitation types, breaking down even the most complex requirements into clear, actionable steps.
            </p>
            
            <button 
              onClick={() => window.location.href = '/subscription'}
              className="bg-[#ffd700] text-[#004aad] hover:bg-[#007bff]/10 font-semibold px-8 py-4 rounded-md text-lg border-0 transition-colors"
            >
              Start 3-Day Free Trial
            </button>
            
            <p className="mt-4 text-sm text-gray-500">
              No credit card required for free trials on our Starter plan
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DocumentTypesPage;
