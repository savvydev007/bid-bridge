
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { useAuth } from '@/contexts/auth-context';
import NavbarLogo from './NavbarLogo';
import UserDropdown from './UserDropdown';
import MobileMenu from './MobileMenu';
import AuthButtons from './AuthButtons';
import NavLinks from './NavLinks';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const {
    user,
    signOut
  } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleDemoClick = () => {
    // Function kept for compatibility, but not used anymore
    // console.log('Demo functionality removed');
  };

  const handleSignOutClick = () => {
    signOut();
  };

  const handleAskArnieClick = () => {
    // Use Chatling API to open the widget
    if (window.Chatling) {
      window.Chatling.open();
    }
  };

  return (
    <>
      <header className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 md:py-6 pb-10 px-4 md:px-8 bg-white shadow-sm')} style={{ height: '110px' }}>
        <div className="container mx-auto flex items-center justify-between h-full">
          <div className="z-20 flex-shrink-0">
            <NavbarLogo />
          </div>

          <NavLinks isAuthenticated={!!user} onAskArnieClick={handleAskArnieClick} />

          <div className="flex items-center space-x-3 z-20">
            {user ? <UserDropdown user={user} onSignOut={handleSignOutClick} /> : <AuthButtons onAskArnieClick={handleAskArnieClick} onDemoClick={handleDemoClick} />}
            
            <button className="md:hidden text-[#004aad] focus:outline-none" onClick={toggleMenu} aria-label="Toggle menu">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobile && <MobileMenu isOpen={isMenuOpen} isAuthenticated={!!user} toggleMenu={toggleMenu} onSignOut={handleSignOutClick} onDemoClick={handleDemoClick} />}
      </header>
    </>
  );
};

export default Navbar;
