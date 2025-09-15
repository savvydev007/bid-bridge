import { supabase } from "@/integrations/supabase/client";
import { Task, TaskStatusType } from "@/components/task-tracker/types";

// Database model shape (matches updated Supabase table structure)
interface TaskDB {
  id: string;
  name: string;
  description?: string;
  status?: string;
  priority?: string;
  project_id?: string;
  user_id: string;
  assignees?: any;
  category?: any;
  goals?: string;
  progress?: number;
  dependencies?: any;
  created_by?: string;
  due_date?: string;
  created_at?: string;
  updated_at?: string;
}

// Convert from DB model to our Task type
const mapDbToTask = (dbTask: TaskDB): Task => {
  return {
    id: dbTask.id,
    title: dbTask.name,
    description: dbTask.description || '',
    status: dbTask.status as TaskStatusType || 'Not Started',
    priority: dbTask.priority as any || 'Medium',
    startDate: dbTask.created_at || new Date().toISOString(),
    dueDate: dbTask.due_date || new Date().toISOString(),
    assignees: Array.isArray(dbTask.assignees) ? dbTask.assignees : [],
    category: Array.isArray(dbTask.category) ? dbTask.category : [],
    goals: dbTask.goals || '',
    progress: dbTask.progress || 0,
    dependencies: Array.isArray(dbTask.dependencies) ? dbTask.dependencies : [],
    createdBy: dbTask.created_by || '',
    createdAt: dbTask.created_at,
    updatedAt: dbTask.updated_at,
    project_id: dbTask.project_id || undefined,
  };
};

// Convert from our Task type to DB model - temporarily disable project_id to fix constraint issue
const mapTaskToDb = (task: Omit<Task, 'id'>, userId: string): { 
  name: string; 
  user_id: string;
  project_id?: string | null;
  description?: string;
  status?: string;
  priority?: string;
  assignees?: any;
  category?: any;
  goals?: string;
  progress?: number;
  dependencies?: any;
  created_by?: string;
  due_date?: string;
} => {
  // Temporarily set project_id to null to avoid foreign key constraint issues
  // until we fix the database schema to reference project_sync table
  const projectId = null;

  // console.log('mapTaskToDb - Input project_id:', task.project_id);
  // console.log('mapTaskToDb - Converted project_id (temporarily null):', projectId);

  return {
    name: task.title,
    user_id: userId,
    project_id: projectId,
    description: task.description,
    status: task.status,
    priority: task.priority,
    assignees: task.assignees,
    category: task.category,
    goals: task.goals,
    progress: task.progress,
    dependencies: task.dependencies,
    created_by: userId,
    due_date: task.dueDate,
  };
};

/**
 * Fetches all tasks for the current authenticated user with real-time subscription
 */
export const fetchTasks = async (): Promise<Task[]> => {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('Authentication error:', authError);
      return [];
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching tasks:', error);
      throw new Error(error.message);
    }
    
    return (data as TaskDB[] || []).map(mapDbToTask);
  } catch (err) {
    console.error('Failed to fetch tasks:', err);
    return [];
  }
};

/**
 * Creates a new task for the current authenticated user
 */
export const createTask = async (task: Omit<Task, 'id'>): Promise<Task | null> => {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('Authentication error:', authError);
      throw new Error('User not authenticated');
    }

    const dbTask = mapTaskToDb(task, user.id);
    // console.log('Creating task with data:', dbTask);
    
    const { data, error } = await supabase
      .from('tasks')
      .insert(dbTask)
      .select()
      .single();
    
    if (error) {
      console.error('Error creating task:', error);
      throw new Error(error.message);
    }
    
    return mapDbToTask(data as TaskDB);
  } catch (err) {
    console.error('Failed to create task:', err);
    return null;
  }
};

/**
 * Updates an existing task
 */
export const updateTask = async (task: Task): Promise<Task | null> => {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('Authentication error:', authError);
      throw new Error('User not authenticated');
    }

    const dbTask = mapTaskToDb(task, user.id);
    // console.log('Updating task with data:', dbTask);
    
    const { data, error } = await supabase
      .from('tasks')
      .update(dbTask)
      .eq('id', task.id)
      .eq('user_id', user.id)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating task:', error);
      throw new Error(error.message);
    }
    
    return mapDbToTask(data as TaskDB);
  } catch (err) {
    console.error('Failed to update task:', err);
    return null;
  }
};

/**
 * Deletes a task by ID (only if user owns it)
 */
export const deleteTask = async (taskId: string): Promise<boolean> => {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('Authentication error:', authError);
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId)
      .eq('user_id', user.id);
    
    if (error) {
      console.error('Error deleting task:', error);
      throw new Error(error.message);
    }
    
    return true;
  } catch (err) {
    console.error('Failed to delete task:', err);
    return false;
  }
};

/**
 * Updates the status of a task
 */
export const updateTaskStatus = async (taskId: string, status: string): Promise<boolean> => {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('Authentication error:', authError);
      throw new Error('User not authenticated');
    }

    const { error } = await supabase
      .from('tasks')
      .update({ status })
      .eq('id', taskId)
      .eq('user_id', user.id);
    
    if (error) {
      console.error('Error updating task status:', error);
      throw new Error(error.message);
    }
    
    return true;
  } catch (err) {
    console.error('Failed to update task status:', err);
    return false;
  }
};

/**
 * Sets up real-time subscription for tasks
 */
export const subscribeToTasks = (userId: string, callback: (tasks: Task[]) => void) => {
  const channel = supabase
    .channel('tasks-changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'tasks',
        filter: `user_id=eq.${userId}`
      },
      async () => {
        // Refetch tasks when changes occur
        const tasks = await fetchTasks();
        callback(tasks);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};

/**
 * Fetches task categories for the current user
 */
export const fetchTaskCategories = async (): Promise<{ id: string; name: string; color?: string }[]> => {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      console.error('Authentication error:', authError);
      return [];
    }

    const { data, error } = await supabase
      .from('task_categories')
      .select('*')
      .eq('user_id', user.id)
      .order('name');
    
    if (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
    
    return data || [];
  } catch (err) {
    console.error('Failed to fetch categories:', err);
    return [];
  }
};
