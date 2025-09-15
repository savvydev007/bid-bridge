import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  Rocket, 
  Search, 
  Users, 
  Vault, 
  MessageSquare, 
  FileText, 
  ListChecks,
  ChevronRight,
  Compass,
  Shield,
  BarChart,
  CheckCircle,
  FolderSync
} from 'lucide-react';
import { cn } from '@/lib/utils';
import SidebarLogo from './navbar/SidebarLogo';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { useAuth } from '@/contexts/auth-context';
import { routeToPermission } from '@/constants/route-permissions';
import { toast } from 'sonner';

type SidebarProps = {
  isOpen: boolean;
  toggleSidebar: () => void;
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const menuItems = [
    { icon: Briefcase, label: 'Business Center', href: '/business-details', 
      subItems: [
        { label: 'TeamSync', href: '/team-sync', icon: Users },
        { label: 'ProjectSync', href: '/project-sync', icon: FolderSync },
      ]
    },
    { icon: Rocket, label: 'SMARTStart', href: '/smart-start' },
    { icon: Search, label: 'SMARTSource', href: '/smart-source',
      subItems: [
        { label: 'SMARTMatch', href: '/smart-match', icon: CheckCircle },
      ] 
    },
    { icon: Compass, label: 'BIDNavigator', href: '/bid-navigator' },
    { icon: FileText, label: 'ProBrief Builder', href: '/brief-builder' },
    { icon: Shield, label: 'RiskShield', href: '/risk-shield' },
    { icon: BarChart, label: 'BID360', href: '/bid360-search' },
    { icon: Vault, label: 'VendorVault', href: '/vendor-vault' },
    { icon: MessageSquare, label: 'CollabHub', href: '/collab-hub',
      subItems: [
        { label: 'Task Tracker', href: '/task-tracker', icon: ListChecks },
      ]
    },
  ];

  const hasPermission = (path: string): boolean => {
    const requiredPermission = routeToPermission[path];
    if (!requiredPermission) return true; // If no permission is required, allow access
    return user?.permission?.includes(requiredPermission) || false;
  };

  const handleMenuClick = (e: React.MouseEvent, path: string) => {
    if (!hasPermission(path)) {
      e.preventDefault();
      if (user?.role === 'admin') {
        toast.error('Upgrade subscription plan', {
          description: 'You can upgrade the subscription tier from the billing page.',
          action: {
            label: 'View Plans',
            onClick: () => navigate('/billing')
          }
        });
      } else {
        toast.error('Upgrade subscription plan', {
          description: 'Please contact your administrator to upgrade your subscription tier.',
          action: {
            label: 'View Plans',
            onClick: () => navigate('/billing')
          }
        });
      }
    }
  };

  const SidebarMenuItem = ({ item, index }: { item: any; index: number }) => {
    const isActive = location.pathname === item.href || 
                     (item.subItems && item.subItems.some((subItem: any) => location.pathname === subItem.href));

    const menuButton = (
      <Link 
        to={item.href}
        onClick={(e) => handleMenuClick(e, item.href)}
        className={cn(
          "flex items-center p-3 rounded-lg transition-all duration-200 group w-full",
          "hover:bg-[#004aad]/10 hover:text-[#004aad]",
          isActive ? "bg-[#004aad]/10 text-[#004aad] font-semibold" : "text-gray-900",
          !hasPermission(item.href) && "opacity-50 cursor-not-allowed",
          isOpen ? "justify-start" : "justify-center"
        )}
      >
        <item.icon className="w-6 h-6 flex-shrink-0 transition-all text-[#004aad]" />
        {isOpen && (
          <span className="ml-3 truncate transition-opacity duration-200">
            {item.label}
          </span>
        )}
      </Link>
    );

    if (!isOpen) {
      return (
        <TooltipProvider key={index}>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="w-full flex justify-center">
                {menuButton}
              </div>
            </TooltipTrigger>
            <TooltipContent side="right" className="ml-2">
              <p>{item.label}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return (
      <li key={index}>
        <div className="mb-2">
          {menuButton}
          
          {item.subItems && (
            <ul className="pl-6 mt-1 space-y-1">
              {item.subItems.map((subItem: any, subIndex: number) => {
                const isSubActive = location.pathname === subItem.href;
                
                return (
                  <li key={`${index}-${subIndex}`}>
                    <Link 
                      to={subItem.href}
                      onClick={(e) => handleMenuClick(e, subItem.href)}
                      className={cn(
                        "flex items-center p-2 rounded-lg transition-all duration-200 hover:bg-[#004aad]/10 group hover:text-[#004aad]",
                        isSubActive ? "bg-[#004aad]/10 text-[#004aad] font-semibold" : "text-gray-900",
                        !hasPermission(subItem.href) && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      <subItem.icon className="w-5 h-5 flex-shrink-0 text-[#004aad]" />
                      <span className="ml-3 truncate">{subItem.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </li>
    );
  };

  return (
    <>
      <aside 
        className={cn(
          "fixed top-0 left-0 z-40 h-screen transition-all duration-300 transform",
          isOpen ? "w-64" : "w-20",
          "bg-white border-r border-gray-200 pt-16 flex flex-col"
        )}
      >
        {/* Logo only when sidebar is open */}
        {isOpen && (
          <div className="mb-4 flex-shrink-0">
            <SidebarLogo />
          </div>
        )}
        
        {/* Scrollable content area */}
        <div className="flex-1 px-2 pb-4 overflow-y-auto overflow-x-hidden">
          <ul className={cn(
            "space-y-1 font-medium",
            isOpen ? "mt-2" : "mt-16 flex flex-col items-center"
          )}>
            {menuItems.map((item, index) => (
              <SidebarMenuItem key={index} item={item} index={index} />
            ))}
          </ul>
        </div>
      </aside>

      {/* Toggle button positioned outside sidebar */}
      <button 
        onClick={toggleSidebar}
        className={cn(
          "fixed top-32 z-50 bg-white shadow-lg border border-gray-200 rounded-r-md transition-all duration-300",
          "flex items-center justify-center w-8 h-8 hover:bg-gray-50",
          isOpen ? "left-64" : "left-20"
        )}
        aria-label="Toggle sidebar"
      >
        <ChevronRight className={cn(
          "h-4 w-4 text-gray-500 transition-transform duration-300",
          isOpen ? "rotate-180" : ""
        )} />
      </button>
    </>
  );
};

export default Sidebar;
