import { useState, useEffect } from 'react';
import { Task, TaskStatusType } from '@/components/task-tracker/types';
import { 
  fetchTasks, 
  createTask, 
  updateTask, 
  deleteTask as deleteTaskFromDb, 
  updateTaskStatus as updateTaskStatusInDb,
  subscribeToTasks
} from '@/services/taskService';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/use-auth';

export const useTaskTracker = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filters, setFilters] = useState({
    priority: '',
    status: '',
    assignee: '',
    dueDate: null as Date | null,
    project: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  
  // Fetch tasks and set up real-time subscription
  useEffect(() => {
    const loadTasks = async () => {
      if (!user) {
        setTasks([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const fetchedTasks = await fetchTasks();
        const typedTasks: Task[] = fetchedTasks.map(task => ({
          ...task,
          status: task.status as TaskStatusType
        }));
        setTasks(typedTasks);
      } catch (error) {
        console.error('Error loading tasks:', error);
        toast.error('Failed to load tasks');
        setTasks([]);
      } finally {
        setIsLoading(false);
      }
    };

    let unsubscribe: (() => void) | null = null;

    if (user) {
      loadTasks();
      
      // Set up real-time subscription
      unsubscribe = subscribeToTasks(user.id, (updatedTasks) => {
        // console.log('Real-time task update received');
        setTasks(updatedTasks.map(task => ({
          ...task,
          status: task.status as TaskStatusType
        })));
      });
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [user]);

  const handleTaskSubmit = async (task: Task) => {
    if (!user) {
      toast.error('Please log in to manage tasks');
      return;
    }

    if (editingTask) {
      try {
        const updatedTask = await updateTask(task);
        if (updatedTask) {
          setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
          toast.success('Task updated successfully');
        } else {
          toast.error('Failed to update task');
        }
      } catch (error) {
        console.error('Error updating task:', error);
        toast.error('Failed to update task');
      }
      setEditingTask(null);
    } else {
      try {
        const newTask = await createTask({
          ...task,
        });
        
        if (newTask) {
          setTasks([newTask, ...tasks]);
          toast.success('Task created successfully');
        } else {
          toast.error('Failed to create task');
        }
      } catch (error) {
        console.error('Error creating task:', error);
        toast.error('Failed to create task');
      }
    }
    setShowTaskForm(false);
  };

  const handleTaskEdit = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleTaskDelete = async (taskId: string) => {
    if (!user) {
      toast.error('Please log in to manage tasks');
      return;
    }

    try {
      const success = await deleteTaskFromDb(taskId);
      
      if (success) {
        setTasks(tasks.filter(task => task.id !== taskId));
        toast.success('Task deleted successfully');
      } else {
        toast.error('Failed to delete task');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (taskId: string, newStatus: TaskStatusType) => {
    if (!user) {
      toast.error('Please log in to manage tasks');
      return;
    }

    try {
      const success = await updateTaskStatusInDb(taskId, newStatus);
      
      if (success) {
        setTasks(tasks.map(task => task.id === taskId ? {
          ...task,
          status: newStatus
        } : task));
        toast.success('Task status updated');
      } else {
        toast.error('Failed to update task status');
      }
    } catch (error) {
      console.error('Error updating task status:', error);
      toast.error('Failed to update task status');
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filters.priority && filters.priority !== 'all' && task.priority !== filters.priority) return false;
    if (filters.status && filters.status !== 'all' && task.status !== filters.status) return false;
    if (filters.assignee && filters.assignee !== 'all' && !task.assignees.includes(filters.assignee)) return false;
    if (filters.project && filters.project !== 'all') {
      if (filters.project === 'no-project' && task.project_id) return false;
      if (filters.project !== 'no-project' && task.project_id !== filters.project) return false;
    }
    if (filters.dueDate && new Date(task.dueDate).toDateString() !== filters.dueDate.toDateString()) return false;
    return true;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);
  
  // Get current page tasks
  const currentTasks = filteredTasks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Reset to first page when items per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [itemsPerPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Scroll to top of list
      window.scrollTo({
        top: document.getElementById('task-list-container')?.offsetTop || 0,
        behavior: 'smooth'
      });
    }
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    if (newItemsPerPage >= 15 && newItemsPerPage <= 100) {
      setItemsPerPage(newItemsPerPage);
    }
  };

  const resetFilters = () => {
    setFilters({
      priority: '',
      status: '',
      assignee: '',
      dueDate: null,
      project: ''
    });
  };
  
  return {
    tasks: currentTasks,
    isLoading,
    filteredTasks,
    showTaskForm,
    editingTask,
    filters,
    currentPage,
    totalPages,
    itemsPerPage,
    handleTaskSubmit,
    handleTaskEdit,
    handleTaskDelete,
    handleStatusChange,
    handlePageChange,
    handleItemsPerPageChange,
    setShowTaskForm,
    setEditingTask,
    resetFilters,
    setFilters,
    user,
  };
};
