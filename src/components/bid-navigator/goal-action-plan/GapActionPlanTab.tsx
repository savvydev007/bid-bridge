
import React from 'react';
import { ActionItem } from './types';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface GapActionPlanTabProps {
  actionItems: ActionItem[];
}

const GapActionPlanTab: React.FC<GapActionPlanTabProps> = ({ actionItems }) => {
  // Helper function to get status icon
  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'in_progress':
        return <Clock className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  // Helper function to get priority color
  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'low':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  // Helper function to get status color
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-[#004aad]';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex justify-between items-center mb-5 border-b pb-3">
        <h3 className="text-lg font-semibold text-[#004aad]">Action Items</h3>
        <div className="flex items-center gap-2">
          <Badge className="bg-[#004aad]">{actionItems.length} Items</Badge>
        </div>
      </div>
      
      {actionItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <div className="text-gray-500 mb-2">No action items found</div>
          <div className="text-sm text-gray-400">Action items will appear here once they're extracted from your documents</div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {actionItems.map((item) => (
            <div 
              key={item.id} 
              className="flex flex-col p-4 rounded-lg border bg-white shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 text-white ${
                    item.status === 'completed' 
                      ? 'bg-green-500' 
                      : item.status === 'in_progress'
                      ? 'bg-[#004aad]'
                      : 'bg-gray-400'
                  }`}>
                    {getStatusIcon(item.status)}
                  </div>
                  <div className="font-medium text-gray-900 line-clamp-1">
                    {item.title || item.action}
                  </div>
                </div>
                <Badge className={`${getPriorityColor(item.priority)} border`}>
                  {item.priority}
                </Badge>
              </div>
              
              <div className="mt-auto grid grid-cols-2 gap-2 text-xs text-gray-500">
                <div className="flex items-center">
                  <span className="font-medium mr-1 text-[#004aad]">Due:</span> 
                  {item.deadline || item.dueDate || 'Not set'}
                </div>
                <div className="flex items-center">
                  <span className="font-medium mr-1 text-[#004aad]">Assigned:</span> 
                  {item.assignedTo || item.responsible || 'Unassigned'}
                </div>
              </div>
              
              <div className="mt-2 pt-2 border-t border-dashed">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getStatusColor(item.status)}`}>
                  {item.status === 'completed'
                    ? 'Completed'
                    : item.status === 'in_progress'
                    ? 'In Progress'
                    : 'Not Started'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GapActionPlanTab;
