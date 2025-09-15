
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Clock, AlertTriangle, CircleDot, FileText, BookOpen } from 'lucide-react';
import { RequirementItem } from '../../types';
import { Skeleton } from '@/components/ui/skeleton';

interface StructuredViewProps {
  sectionData: any;
  isLoading: boolean;
}

export const StructuredView: React.FC<StructuredViewProps> = ({ sectionData, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-4 mt-4">
        <Skeleton className="h-8 w-1/2 mb-4" />
        {[1, 2, 3].map((i) => (
          <Card key={i} className="mb-4">
            <CardHeader className="pb-2">
              <Skeleton className="h-6 w-3/4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6 mb-2" />
              <Skeleton className="h-4 w-4/6" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const requirements = sectionData?.requirements || [];
  
  if (requirements.length === 0) {
    return (
      <div className="flex items-center gap-3 bg-yellow-50 border border-yellow-200 p-4 rounded-md mt-4">
        <AlertTriangle className="text-yellow-600 h-5 w-5 flex-shrink-0" />
        <p className="text-sm text-yellow-800">
          No detailed requirements could be identified in the document.
          Please review the original RFP for complete deliverable specifications.
        </p>
      </div>
    );
  }

  // Group requirements by category if available
  const groupedRequirements: Record<string, RequirementItem[]> = {};
  
  requirements.forEach((req: RequirementItem) => {
    const category = req.category || 'general';
    if (!groupedRequirements[category]) {
      groupedRequirements[category] = [];
    }
    groupedRequirements[category].push(req);
  });

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'technical': return <FileText className="h-5 w-5 text-blue-600" />;
      case 'management': return <BookOpen className="h-5 w-5 text-purple-600" />;
      case 'experience': return <Clock className="h-5 w-5 text-green-600" />;
      default: return <CircleDot className="h-5 w-5 text-[#004aad]" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">High Priority</span>;
      case 'medium':
        return <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Medium</span>;
      case 'low':
        return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Low</span>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 mt-4">
      {Object.entries(groupedRequirements).map(([category, reqs]) => (
        <div key={category} className="space-y-3">
          <div className="flex items-center gap-2">
            {getCategoryIcon(category)}
            <h3 className="text-lg font-semibold capitalize">{category} Requirements</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {reqs.map((req: RequirementItem) => (
              <Card key={req.id} className="border-l-4 border-l-[#004aad]">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-base font-medium">{req.title}</CardTitle>
                    {getPriorityBadge(req.priority)}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 mb-3">{req.description}</p>
                  
                  <div className="flex flex-wrap gap-2 text-xs">
                    {req.deadline && (
                      <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                        <Clock className="h-3 w-3" />
                        <span>Deadline: {req.deadline}</span>
                      </div>
                    )}
                    
                    {req.type && (
                      <div className="flex items-center gap-1 bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                        <span>Type: {req.type}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-800">Compliance Reminder</h4>
              <p className="text-sm text-blue-700 mt-1">
                All deliverables must be submitted according to the specifications outlined in the RFP.
                Missing requirements may result in disqualification.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
