
import React from 'react';
import { Linkedin, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-bidbridgeBlue dark:bg-gray-900 text-white pt-8 pb-4 px-0 py-0 transition-colors duration-300">
      <div className="container mx-auto py-[35px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="mb-4">
              <a href="/" className="text-2xl font-bold hover:text-bidbridgeHighlight transition-colors duration-300">
                <span className="text-white">BID</span>
                <span className="text-slate-50 dark:text-gray-200">Bridge</span>
                <span className="text-slate-50 dark:text-gray-200">Ven</span>
              </a>
              <p className="text-sm mt-1 italic text-gray-300 dark:text-gray-400">
                Submit with Confidence
              </p>
            </div>
            <p className="text-gray-300 dark:text-gray-400 mb-6 max-w-md">
              BIDBridgeVen helps businesses navigate procurement processes successfully, 
              providing expertise and support at every step of the bidding journey.
            </p>
          </div>
          
          <div className="md:col-span-2 flex flex-col items-start md:items-end">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-4">
                Follow Us on Social Media
              </h3>
              <div className="flex space-x-4">
                <a href="https://www.linkedin.com/company/ctcglobalsolutions" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 dark:bg-gray-700/50 flex items-center justify-center hover:bg-bidbridgeHighlight dark:hover:bg-blue-600 transition-colors duration-300">
                  <Linkedin size={18} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 dark:bg-gray-700/50 flex items-center justify-center hover:bg-bidbridgeHighlight dark:hover:bg-blue-600 transition-colors duration-300">
                  <Twitter size={18} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 dark:bg-gray-700/50 flex items-center justify-center hover:bg-bidbridgeHighlight dark:hover:bg-blue-600 transition-colors duration-300">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-4 border-t border-white/10 dark:border-gray-600/30 text-center md:flex md:justify-between md:items-center">
          <p className="text-sm mb-4 md:mb-0 text-slate-50 dark:text-gray-300">
            © {currentYear} BIDBridgeVen. All rights reserved.
          </p>
          <div className="text-gray-400 dark:text-gray-500 text-sm flex flex-col md:flex-row md:space-x-4 space-y-2 md:space-y-0">
            <Link to="/products-services" className="hover:text-bidbridgeGold dark:hover:text-yellow-400 transition-colors">Products & Services</Link>
            <Link to="/learning-library" className="hover:text-bidbridgeGold dark:hover:text-yellow-400 transition-colors">Learning Library</Link>
            <Link to="/privacy-policy" className="hover:text-bidbridgeGold dark:hover:text-yellow-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-bidbridgeGold dark:hover:text-yellow-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
