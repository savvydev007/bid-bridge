
import React from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import TaskForm from './TaskForm';
import { Task } from '../types';

interface TaskFormDesktopProps {
  showTaskForm: boolean;
  editingTask: Task | null;
  onTaskSubmit: (task: Task) => void;
  onClose: () => void;
}

const TaskFormDesktop: React.FC<TaskFormDesktopProps> = ({
  showTaskForm,
  editingTask,
  onTaskSubmit,
  onClose
}) => {
  return (
    <div className={`${showTaskForm ? 'block' : 'hidden'}`}>
      <Card className="mb-6 shadow-md border-[#007bff]/10 overflow-hidden">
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
        <div className="p-6">
          <TaskForm 
            onSubmit={onTaskSubmit} 
            onCancel={onClose} 
            task={editingTask} 
            isHorizontal={true} 
          />
        </div>
      </Card>
    </div>
  );
};

export default TaskFormDesktop;
