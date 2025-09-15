import React from 'react';
import { Info } from 'lucide-react';
const VendorVaultWelcomeBanner: React.FC = () => {
  return <div className="bg-gradient-to-r from-[#004aad] to-[#007bff] text-white p-6 rounded-lg mb-6">
      <div className="flex items-start space-x-4">
        <Info className="h-6 w-6 mt-1 flex-shrink-0" />
        <div>
          <h2 className="font-semibold mb-2 text-3xl">Welcome to VendorVault</h2>
          <p className="text-blue-100 leading-relaxed">
            Your centralized document repository for streamlined proposal creation. Upload, organize, and access your capability statements, certifications, past proposals, and supporting documents all in one secure location.
          </p>
        </div>
      </div>
    </div>;
};
export default VendorVaultWelcomeBanner;