
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Users, BarChart, Briefcase, Server, Settings, HelpCircle, LogOut } from 'lucide-react';
import { useArnieChat } from '@/hooks/use-arnie-chat';

interface MobileMenuProps {
  isOpen: boolean;
  isAuthenticated: boolean;
  toggleMenu: () => void;
  onSignOut: () => void;
  onDemoClick: () => void; // Keeping parameter to maintain compatibility
}

const MobileMenu: React.FC<MobileMenuProps> = ({ 
  isOpen, 
  isAuthenticated, 
  toggleMenu, 
  onSignOut,
  onDemoClick // Keeping parameter to maintain compatibility
}) => {
  const { openChat } = useArnieChat();
  
  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 right-0 bg-white shadow-md z-40 transition-all duration-300 ease-in-out">
      <nav className="py-3 px-6">
        <ul className="space-y-2">
          <li>
            <Link 
              to="/" 
              className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
              onClick={toggleMenu}
            >
              <Home size={20} />
              <span>Home</span>
            </Link>
          </li>
          
          <li>
            <Link 
              to="/pricing" 
              className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
              onClick={toggleMenu}
            >
              <Server size={20} />
              <span>Pricing</span>
            </Link>
          </li>
          
          <li>
            <Link 
              to="/document-types" 
              className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
              onClick={toggleMenu}
            >
              <Briefcase size={20} />
              <span>Document Types</span>
            </Link>
          </li>
          
          <li>
            <Link 
              to="/case-studies" 
              className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
              onClick={toggleMenu}
            >
              <BarChart size={20} />
              <span>Case Studies</span>
            </Link>
          </li>
          
          <li>
            <Link 
              to="/blog" 
              className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
              onClick={toggleMenu}
            >
              <HelpCircle size={20} />
              <span>Blog</span>
            </Link>
          </li>

          {isAuthenticated ? (
            <>
              <li>
                <Link 
                  to="/dashboard" 
                  className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
                  onClick={toggleMenu}
                >
                  <Briefcase size={20} />
                  <span>Dashboard</span>
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    openChat();
                    toggleMenu();
                  }}
                  className="flex items-center space-x-2 py-2 px-2 w-full text-left hover:bg-gray-100 text-gray-800"
                >
                  <span className="flex items-center justify-center w-5 h-5 bg-[#004aad] text-white text-xs">AI</span>
                  <span>ARNIE</span>
                </button>
              </li>
              <li>
                <Link 
                  to="/account" 
                  className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
                  onClick={toggleMenu}
                >
                  <Users size={20} />
                  <span>Account</span>
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => {
                    onSignOut();
                    toggleMenu();
                  }}
                  className="flex items-center space-x-2 py-2 px-2 w-full text-left hover:bg-gray-100 text-red-600"
                >
                  <LogOut size={20} />
                  <span>Sign Out</span>
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link 
                  to="/sign-in" 
                  className="flex items-center space-x-2 py-2 px-2 hover:bg-gray-100 text-gray-800"
                  onClick={toggleMenu}
                >
                  <span>Sign In</span>
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </div>
  );
};

export default MobileMenu;
