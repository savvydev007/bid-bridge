
import React from 'react';
import { Link } from 'react-router-dom';

const NavbarLogo: React.FC = () => {
  return (
    <div className="flex items-center">
      <Link to="/" className="flex items-center">
        <img 
          src="/lovable-uploads/9bfd2c69-6904-4274-b624-8bb8e9a0dfbf.png"
          alt="BIDBridgeVen Logo" 
          className="h-40 md:h-56 object-contain" 
        />
      </Link>
    </div>
  );
};

export default NavbarLogo;
