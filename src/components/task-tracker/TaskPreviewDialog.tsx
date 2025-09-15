
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calendar, Clock, Target, Users } from 'lucide-react';
import { Task } from './types';
import { format } from 'date-fns';

interface TaskPreviewDialogProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teamMembers: any[];
}

const TaskPreviewDialog: React.FC<TaskPreviewDialogProps> = ({
  task,
  open,
  onOpenChange,
  teamMembers
}) => {
  if (!task) return null;

  const getAssigneeNames = (assigneeIds: string[]) => {
    return assigneeIds.map(id => {
      const member = teamMembers.find(m => m.id === id);
      return member ? member.full_name : 'Unknown';
    }).join(', ');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-500';
      case 'In Progress': return 'bg-blue-500';
      case 'Under Review': return 'bg-purple-500';
      case 'Not Started': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-[#004aad]">
            {task.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Status and Priority */}
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Status:</span>
              <Badge className={`${getStatusColor(task.status)} text-white`}>
                {task.status}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Priority:</span>
              <Badge className={`${getPriorityColor(task.priority)} text-white`}>
                {task.priority}
              </Badge>
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <div>
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-md">
                {task.description}
              </p>
            </div>
          )}

          {/* Goals */}
          {task.goals && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-[#007bff]" />
                <h3 className="font-medium">Goals</h3>
              </div>
              <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-md">
                {task.goals}
              </p>
            </div>
          )}

          {/* Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">Progress</h3>
              <span className="text-sm text-gray-600">{task.progress || 0}%</span>
            </div>
            <Progress value={task.progress || 0} className="h-2" />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#007bff]" />
              <div>
                <p className="text-sm font-medium">Start Date</p>
                <p className="text-sm text-gray-600">
                  {format(new Date(task.startDate), 'MMM dd, yyyy')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#007bff]" />
              <div>
                <p className="text-sm font-medium">Due Date</p>
                <p className="text-sm text-gray-600">
                  {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                </p>
              </div>
            </div>
          </div>

          {/* Assignees */}
          {task.assignees && task.assignees.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-4 w-4 text-[#007bff]" />
                <h3 className="font-medium">Assignees</h3>
              </div>
              <p className="text-sm text-gray-600">
                {getAssigneeNames(task.assignees)}
              </p>
            </div>
          )}

          {/* Categories */}
          {task.category && task.category.length > 0 && (
            <div>
              <h3 className="font-medium mb-2">Categories</h3>
              <div className="flex flex-wrap gap-2">
                {task.category.map((cat, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {cat}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Dependencies */}
          {task.dependencies && task.dependencies.length > 0 && (
            <div>
              <h3 className="font-medium mb-2">Dependencies</h3>
              <div className="flex flex-wrap gap-2">
                {task.dependencies.map((dep, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {dep}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="pt-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 space-y-1">
              {task.createdAt && (
                <p>Created: {format(new Date(task.createdAt), 'MMM dd, yyyy HH:mm')}</p>
              )}
              {task.updatedAt && (
                <p>Last updated: {format(new Date(task.updatedAt), 'MMM dd, yyyy HH:mm')}</p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TaskPreviewDialog;
