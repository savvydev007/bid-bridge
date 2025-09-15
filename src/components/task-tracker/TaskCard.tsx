
import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  MoreVertical, 
  Edit, 
  Trash2, 
  Calendar,
  Users,
  Eye
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Task, TaskStatusType } from './types';
import { format } from 'date-fns';
import TaskPreviewDialog from './TaskPreviewDialog';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: TaskStatusType) => void;
  teamMembers: any[];
}

const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onEdit, 
  onDelete, 
  onStatusChange,
  teamMembers 
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);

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

  const getAssigneeNames = (assigneeIds: string[]) => {
    // console.log('TaskCard - task assignees:', assigneeIds);
    // console.log('TaskCard - available team members:', teamMembers);
    
    // Safety check for undefined or invalid inputs
    if (!Array.isArray(assigneeIds) || !Array.isArray(teamMembers)) {
      return 'No assignees';
    }
    
    if (assigneeIds.length === 0) {
      return 'No assignees';
    }
    
    return assigneeIds.map(id => {
      // console.log(`Looking for assignee ID: ${id}`);
      const member = teamMembers.find(m => m && m.id === id);
      // console.log('Found member:', member);
      return member ? member.full_name || member.name || 'Unknown' : 'Unknown';
    }).join(', ');
  };

  return (
    <>
      <Card className="hover:shadow-md transition-shadow duration-200 border-l-4 border-l-[#007bff]">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{task.title}</h3>
              <div className="flex items-center gap-2 mb-2">
                <Badge className={`${getStatusColor(task.status)} text-white text-xs`}>
                  {task.status}
                </Badge>
                <Badge className={`${getPriorityColor(task.priority)} text-white text-xs`}>
                  {task.priority}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setPreviewOpen(true)}
                className="h-8 w-8 text-gray-500 hover:text-[#007bff]"
              >
                <Eye className="h-4 w-4" />
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(task)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => onDelete(task.id)}
                    className="text-red-600"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {task.description && (
            <p className="text-gray-600 text-sm line-clamp-2">{task.description}</p>
          )}

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium">{task.progress || 0}%</span>
              </div>
              <Progress value={task.progress || 0} className="h-2" />
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center text-gray-600">
                <Calendar className="mr-1 h-4 w-4" />
                <span>Due: {format(new Date(task.dueDate), 'MMM dd')}</span>
              </div>
              
              {task.assignees && task.assignees.length > 0 && (
                <div className="flex items-center text-gray-600">
                  <Users className="mr-1 h-4 w-4" />
                  <span className="truncate max-w-[120px]">
                    {getAssigneeNames(task.assignees)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center">
              <div className="flex gap-1">
                {task.category?.slice(0, 2).map((cat, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {cat}
                  </Badge>
                ))}
                {task.category && task.category.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{task.category.length - 2}
                  </Badge>
                )}
              </div>

              <Select 
                value={task.status} 
                onValueChange={(value) => onStatusChange(task.id, value as TaskStatusType)}
              >
                <SelectTrigger className="w-[130px] h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Not Started">Not Started</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <TaskPreviewDialog
        task={task}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        teamMembers={teamMembers}
      />
    </>
  );
};

export default TaskCard;
