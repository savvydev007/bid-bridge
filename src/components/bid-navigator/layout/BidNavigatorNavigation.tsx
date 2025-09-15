
import { Link, useLocation } from 'react-router-dom';
import { ChevronRightIcon, UploadCloudIcon, FileTextIcon, BookIcon, ListTodoIcon, ClipboardCheckIcon, BrainCircuitIcon } from 'lucide-react';

const navigation = [
  {
    name: 'File Upload',
    href: '/bid-navigator',
    icon: UploadCloudIcon,
  },
  {
    name: 'Document Analyzer',
    href: '/bid-navigator/document-analyzer',
    icon: FileTextIcon,
  },
  {
    name: 'Knowledge Bank',
    href: '/bid-navigator/knowledge-bank',
    icon: BookIcon,
  },
  {
    name: 'Goal Action Plan',
    href: '/bid-navigator/goal-action-plan',
    icon: ListTodoIcon,
  },
  {
    name: 'Response Wizard',
    href: '/bid-navigator/response-wizard',
    icon: ClipboardCheckIcon,
  },
  {
    name: 'AI Settings',
    href: '/bid-navigator/ai-settings',
    icon: BrainCircuitIcon,
  }
];

export default function BidNavigatorNavigation() {
  const location = useLocation();
  const pathname = location.pathname;
  
  return (
    <nav className="flex-1 overflow-y-auto mb-8">
      <ul className="space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.name}>
              <Link
                to={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors
                  ${isActive 
                    ? 'bg-[#004aad] text-white'
                    : 'text-gray-700 hover:text-[#004aad] hover:bg-gray-100'
                  }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="flex-1">{item.name}</span>
                <ChevronRightIcon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
