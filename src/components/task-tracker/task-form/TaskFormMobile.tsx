
import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import TaskForm from './TaskForm';
import { Task } from '../types';

interface TaskFormMobileProps {
  showTaskForm: boolean;
  editingTask: Task | null;
  onTaskSubmit: (task: Task) => void;
  onOpenChange: (open: boolean) => void;
  onClose: () => void;
}

const TaskFormMobile: React.FC<TaskFormMobileProps> = ({
  showTaskForm,
  editingTask,
  onTaskSubmit,
  onOpenChange,
  onClose
}) => {
  return (
    <Sheet open={showTaskForm} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[90%] p-0 overflow-hidden">
        <div className="bg-gradient-to-r from-[#007bff]/10 to-[#004aad]/5 px-6 py-4 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-[#004aad]">
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h2>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="p-6 overflow-auto h-[calc(100%-60px)]">
          <TaskForm 
            onSubmit={onTaskSubmit} 
            onCancel={onClose} 
            task={editingTask} 
            isHorizontal={false} 
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default TaskFormMobile;
