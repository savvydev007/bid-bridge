
import React from 'react';
import { useLocation } from 'react-router-dom';
import { CalendarClock } from 'lucide-react';

const ComingSoonPage = () => {
  const location = useLocation();
  const path = location.pathname.substring(1); // Remove leading slash
  const pageName = path.split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full text-center">
        <div className="rounded-full bg-blue-50 p-3 w-16 h-16 flex items-center justify-center mx-auto mb-4">
          <CalendarClock className="h-8 w-8 text-[#004aad]" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {pageName} Coming Soon
        </h1>
        <p className="text-gray-600 mb-6">
          We're working hard to bring you this exciting feature. Please check back soon!
        </p>
        <a 
          href="/dashboard" 
          className="inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-medium rounded-md text-white bg-[#004aad] hover:bg-[#004aad]/90"
        >
          Return to Dashboard
        </a>
      </div>
    </div>
  );
};

export default ComingSoonPage;
