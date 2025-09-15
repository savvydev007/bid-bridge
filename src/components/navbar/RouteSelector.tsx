import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Monitor } from 'lucide-react';

const RouteSelector: React.FC = () => {
  const location = useLocation();
  
  const getRouteLabel = (pathname: string) => {
    switch (pathname) {
      case '/':
        return 'Home';
      case '/dashboard':
        return 'Dashboard';
      case '/business-details':
        return 'Business Center';
      case '/business-details/team-sync':
        return 'TeamSync';
      case '/business-details/project-sync':
        return 'ProjectSync';
      case '/smart-start':
        return 'SMARTStart';
      case '/smart-source':
        return 'SMARTSource';
      case '/smart-match':
        return 'SMARTMatch';
      case '/bid-navigator':
        return 'BIDNavigator';
      case '/brief-builder':
        return 'ProBrief Builder';
      case '/risk-shield':
        return 'RiskShield';
      case '/bid360-search':
        return 'BID360';
      case '/vendor-vault':
        return 'VendorVault';
      case '/collab-hub':
        return 'CollabHub';
      case '/task-tracker':
        return 'Task Tracker';
      default:
        return pathname;
    }
  };

  const currentRoute = getRouteLabel(location.pathname);

  return (
    <Select value={location.pathname} disabled>
      <SelectTrigger className="w-auto min-w-[200px] bg-transparent border-gray-600 text-white">
        <div className="flex items-center gap-2">
          <Monitor className="h-4 w-4" />
          <span>{currentRoute}</span>
        </div>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={location.pathname}>{currentRoute}</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default RouteSelector;
