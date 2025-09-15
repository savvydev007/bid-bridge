import React from 'react';
import { Link } from 'react-router-dom';
import { Home, LayoutDashboard, Package, BookOpen } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
interface NavLinksProps {
  isAuthenticated: boolean;
  onAskArnieClick: () => void;
}
const NavLinks: React.FC<NavLinksProps> = ({
  isAuthenticated,
  onAskArnieClick
}) => {
  return <div className="hidden md:flex items-center justify-center flex-grow z-10">
      <div className="flex justify-center w-full space-x-4">
        <Link to="/" className="nav-link flex items-center text-[#004aad] px-4 py-2 rounded-md hover:text-[#007bff] transition-colors">
          
          
        </Link>
        
        <Link to="/products-services" className="nav-link flex items-center text-[#004aad] px-4 py-2 rounded-md hover:text-[#007bff] transition-colors">
          <Package size={20} className="mr-2" />
          <span>Products & Services</span>
        </Link>
        
        <Link to="/learning-library" className="nav-link flex items-center text-[#004aad] px-4 py-2 rounded-md hover:text-[#007bff] transition-colors">
          <BookOpen size={20} className="mr-2" />
          <span>Learning Library</span>
        </Link>
        
        {isAuthenticated && <>
            <Link to="/dashboard" className="nav-link flex items-center text-[#004aad] px-4 py-2 rounded-md hover:text-[#007bff] transition-colors">
              <LayoutDashboard size={20} className="mr-2" />
              <span>Dashboard</span>
            </Link>
            
            <button onClick={onAskArnieClick} className="nav-link flex items-center text-[#004aad] px-4 py-2 rounded-md hover:text-[#007bff] transition-colors">
              <Avatar className="h-8 w-8 mr-2">
                <AvatarFallback className="bg-[#004aad] text-white">AI</AvatarFallback>
              </Avatar>
              <span>ASK ARNIE</span>
            </button>
          </>}
      </div>
    </div>;
};
export default NavLinks;