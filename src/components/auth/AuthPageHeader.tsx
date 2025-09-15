
import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

interface AuthPageHeaderProps {
  title: string;
  subtitle: string;
}

const AuthPageHeader: React.FC<AuthPageHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-8 text-center relative">
      <Link to="/" className="inline-block mb-6">
        <img 
          src="/lovable-uploads/9bfd2c69-6904-4274-b624-8bb8e9a0dfbf.png"
          alt="BIDBridgeVen Logo" 
          className="h-12 mx-auto object-contain"
        />
      </Link>
      <h1 className="text-2xl md:text-3xl font-bold text-[#004aad]">{title}</h1>
      <p className="mt-2 text-gray-600">{subtitle}</p>
      
      {/* X button to return to landing page */}
      <Link 
        to="/" 
        className="absolute top-0 right-0 p-2 text-gray-500 hover:text-gray-800 transition-colors"
        aria-label="Close"
      >
        <X size={24} />
      </Link>
    </div>
  );
};

export default AuthPageHeader;
