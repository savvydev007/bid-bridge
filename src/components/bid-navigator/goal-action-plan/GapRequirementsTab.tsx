
import React, { useState, useEffect } from 'react';
import { RequirementItem } from './types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Search, Calendar, Clock, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface GapRequirementsTabProps {
  requirements: RequirementItem[];
}

const GapRequirementsTab: React.FC<GapRequirementsTabProps> = ({ requirements }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState<'all' | 'urgent' | 'upcoming' | 'later'>('all');
  const [filteredRequirements, setFilteredRequirements] = useState<RequirementItem[]>(requirements);
  
  // Get today's date for comparing deadlines
  const today = new Date();
  const in7Days = new Date();
  in7Days.setDate(today.getDate() + 7);
  
  // Parse date from deadline string (handles various formats)
  const parseDeadlineDate = (deadline?: string): Date | null => {
    if (!deadline || deadline === "See project timeline") return null;
    
    // Try to extract date portion if there's a time component
    const dateOnlyString = deadline.split(' at ')[0];
    
    // Try different date formats
    const formats = [
      // MM/DD/YYYY
      (str: string) => {
        const match = str.match(/(\d{1,2})[-\/](\d{1,2})[-\/](\d{4}|\d{2})/);
        if (match) {
          const year = match[3].length === 2 ? '20' + match[3] : match[3];
          return new Date(`${match[1]}/${match[2]}/${year}`);
        }
        return null;
      },
      // Month DD, YYYY
      (str: string) => {
        const match = str.match(/([A-Za-z]+)\s+(\d{1,2}),?\s*(\d{4})/);
        if (match) return new Date(`${match[1]} ${match[2]}, ${match[3]}`);
        return null;
      },
      // DD Month YYYY
      (str: string) => {
        const match = str.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
        if (match) return new Date(`${match[2]} ${match[1]}, ${match[3]}`);
        return null;
      }
    ];
    
    for (const formatFn of formats) {
      const date = formatFn(dateOnlyString);
      if (date && !isNaN(date.getTime())) {
        return date;
      }
    }
    
    return null;
  };
  
  // Group requirements by deadline for better organization
  const groupRequirementsByDeadline = (reqs: RequirementItem[]) => {
    return reqs.reduce((acc, req) => {
      const deadline = req.deadline || 'Unspecified';
      if (!acc[deadline]) {
        acc[deadline] = [];
      }
      acc[deadline].push(req);
      return acc;
    }, {} as Record<string, RequirementItem[]>);
  };
  
  // Sort deadlines chronologically if possible
  const getSortedDeadlines = (groupedReqs: Record<string, RequirementItem[]>) => {
    return Object.keys(groupedReqs).sort((a, b) => {
      const dateA = parseDeadlineDate(a);
      const dateB = parseDeadlineDate(b);
      
      if (dateA && dateB) {
        return dateA.getTime() - dateB.getTime();
      } else if (dateA) {
        return -1; // Dates come before non-dates
      } else if (dateB) {
        return 1;  // Non-dates come after dates
      }
      return a.localeCompare(b); // Fall back to string comparison
    });
  };
  
  // Calculate urgency based on deadline
  const getUrgencyClass = (deadline?: string): string => {
    const date = parseDeadlineDate(deadline);
    if (!date) return "bg-gray-100 text-gray-700"; // Unknown/unspecified
    
    if (date < today) {
      return "bg-red-100 text-red-800"; // Past due
    } else if (date <= in7Days) {
      return "bg-orange-100 text-orange-800"; // Due soon
    } else {
      return "bg-blue-100 text-blue-800"; // Upcoming
    }
  };
  
  // Format relative time (e.g., "2 days ago", "in 5 days")
  const getRelativeTime = (deadline?: string): string => {
    const date = parseDeadlineDate(deadline);
    if (!date) return "";
    
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return `${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''} overdue`;
    } else if (diffDays === 0) {
      return "Due today";
    } else {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''} remaining`;
    }
  };
  
  // Filter requirements based on search term and filter type
  useEffect(() => {
    let filtered = [...requirements];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(req => 
        req.title.toLowerCase().includes(term) || 
        req.description.toLowerCase().includes(term) ||
        (req.deadline && req.deadline.toLowerCase().includes(term))
      );
    }
    
    // Apply time-based filter
    if (filterBy !== 'all') {
      filtered = filtered.filter(req => {
        const date = parseDeadlineDate(req.deadline);
        if (!date) return filterBy === 'later'; // Unspecified dates go to "later"
        
        switch (filterBy) {
          case 'urgent':
            return date <= in7Days;
          case 'upcoming':
            return date > in7Days && date <= new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
          case 'later':
            return date > new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
          default:
            return true;
        }
      });
    }
    
    setFilteredRequirements(filtered);
  }, [searchTerm, filterBy, requirements]);
  
  // Group the filtered requirements
  const groupedRequirements = groupRequirementsByDeadline(filteredRequirements);
  const sortedDeadlines = getSortedDeadlines(groupedRequirements);

  // Save scroll position before tab switching or page navigation
  useEffect(() => {
    const saveScrollPosition = () => {
      sessionStorage.setItem('requirementsTabScrollPosition', window.scrollY.toString());
    };
    
    // Save position when user leaves
    window.addEventListener('beforeunload', saveScrollPosition);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        saveScrollPosition();
      }
    });
    
    // Restore position when component mounts
    const savedPosition = sessionStorage.getItem('requirementsTabScrollPosition');
    if (savedPosition) {
      window.scrollTo(0, parseInt(savedPosition, 10));
    }
    
    return () => {
      window.removeEventListener('beforeunload', saveScrollPosition);
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
        <h3 className="font-medium text-[#004aad] mb-3">RFP Requirements</h3>
        
        {/* Search and filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-grow">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search requirements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-9"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-1 flex-shrink-0">
            <TabsList className="h-9">
              <TabsTrigger
                value="all"
                onClick={() => setFilterBy('all')}
                className={`text-xs px-3 ${filterBy === 'all' ? 'bg-[#007bff] text-white' : ''}`}
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value="urgent"
                onClick={() => setFilterBy('urgent')}
                className={`text-xs px-3 ${filterBy === 'urgent' ? 'bg-[#007bff] text-white' : ''}`}
              >
                <Clock className="h-3 w-3 mr-1" />
                Urgent
              </TabsTrigger>
              <TabsTrigger
                value="upcoming"
                onClick={() => setFilterBy('upcoming')}
                className={`text-xs px-3 ${filterBy === 'upcoming' ? 'bg-[#007bff] text-white' : ''}`}
              >
                <Calendar className="h-3 w-3 mr-1" />
                Upcoming
              </TabsTrigger>
              <TabsTrigger
                value="later"
                onClick={() => setFilterBy('later')}
                className={`text-xs px-3 ${filterBy === 'later' ? 'bg-[#007bff] text-white' : ''}`}
              >
                <Filter className="h-3 w-3 mr-1" />
                Later
              </TabsTrigger>
            </TabsList>
          </div>
        </div>
        
        {filteredRequirements.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-gray-500">
            <p>No requirements found matching your search.</p>
            <p className="text-sm mt-2">Try adjusting your search criteria or filter settings.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedDeadlines.map(deadline => (
              <div key={deadline} className="space-y-4">
                <h4 className={`text-sm font-semibold p-2 rounded border-l-4 border-[#007bff] sticky top-0 z-10 flex justify-between items-center ${getUrgencyClass(deadline)}`}>
                  <span>Due: {deadline}</span>
                  {parseDeadlineDate(deadline) && (
                    <Badge variant="outline" className="ml-2 text-xs font-normal">
                      {getRelativeTime(deadline)}
                    </Badge>
                  )}
                </h4>
                
                {groupedRequirements[deadline].map((req) => (
                  <div 
                    key={req.id} 
                    className="border-l-2 border-[#007bff] pl-3 py-2 hover:bg-blue-50 transition-colors rounded-r-md"
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                      <h4 className="font-medium text-sm">{req.title}</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 inline-block whitespace-nowrap">
                        Req #{req.id}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{req.description}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GapRequirementsTab;
