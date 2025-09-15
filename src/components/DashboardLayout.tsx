import React, { useState } from 'react';
import Navbar from './navbar';
import Sidebar from './Sidebar';
interface DashboardLayoutProps {
  children: React.ReactNode;
  contentClassName?: string; // Added to allow custom content classes
}
const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  contentClassName = 'main-content'
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  return <div className="min-h-screen bg-white">
      <Navbar />
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      <main className={`transition-all duration-300 pt-24 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'} ${contentClassName}`}>
        <div className="container mx-auto px-4 py-8 bg-white">
          {children}
        </div>
      </main>
    </div>;
};
export default DashboardLayout;