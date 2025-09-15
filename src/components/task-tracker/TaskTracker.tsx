import React from 'react';
import { Plus, AlertCircle, Loader2, LogIn } from 'lucide-react';
import TaskList from './TaskList';
import TaskFilterBar from './TaskFilterBar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useMediaQuery } from '@/hooks/use-media-query';
import TaskFormDesktop from './task-form/TaskFormDesktop';
import TaskFormMobile from './task-form/TaskFormMobile';
import TaskPagination from './TaskPagination';
import TaskPaginationSettings from './TaskPaginationSettings';
import { useTaskTracker } from '@/hooks/use-task-tracker';
import { Link } from 'react-router-dom';

const TaskTracker: React.FC = () => {
  const {
    tasks,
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
    user
  } = useTaskTracker();
  
  const isMobile = useMediaQuery("(max-width: 768px)");

  const handleFormClose = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  // Show login prompt if user is not authenticated
  if (!user) {
    return (
      <div className="w-full h-full max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 border-b pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="bg-[#007bff] text-white p-1 rounded-md">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 11L12 14L15 11M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-[#004aad]">Task Tracker</h1>
            </div>
            <p className="text-gray-600">
              Stay organized and keep your team aligned. Easily assign tasks, set priorities, track progress, and manage deadlines — all in one place.
            </p>
          </div>
        </div>

        <Card className="p-8 text-center max-w-md mx-auto">
          <div className="flex flex-col items-center gap-4">
            <LogIn className="h-12 w-12 text-[#007bff]" />
            <h3 className="text-lg font-semibold text-gray-900">Sign in to manage your tasks</h3>
            <p className="text-gray-600">
              You need to be signed in to create and manage tasks. Sign in to get started with your task management.
            </p>
            <Button asChild className="bg-[#007bff] hover:bg-[#004aad] text-white">
              <Link to="/auth">Sign In</Link>
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full h-full max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 border-b pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="bg-[#007bff] text-white p-1 rounded-md">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 11L12 14L15 11M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-[#004aad]">Task Tracker</h1>
          </div>
          <p className="text-gray-600">
            Stay organized and keep your team aligned. Easily assign tasks, set priorities, track progress, and manage deadlines — all in one place.
          </p>
        </div>
        
        <Button 
          onClick={() => {
            setEditingTask(null);
            setShowTaskForm(true);
          }} 
          className="bg-[#007bff] hover:bg-[#004aad] text-white shadow-sm"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Task
        </Button>
      </div>

      {/* Desktop form */}
      <div className="hidden md:block">
        <TaskFormDesktop 
          showTaskForm={showTaskForm}
          editingTask={editingTask}
          onTaskSubmit={handleTaskSubmit}
          onClose={handleFormClose}
        />
      </div>

      {/* Mobile form */}
      {isMobile && (
        <TaskFormMobile 
          showTaskForm={showTaskForm}
          editingTask={editingTask}
          onTaskSubmit={handleTaskSubmit}
          onOpenChange={setShowTaskForm}
          onClose={handleFormClose}
        />
      )}

      <Card className="mb-6 shadow-sm border-[#007bff]/10">
        <div className="p-4">
          <TaskFilterBar filters={filters} setFilters={setFilters} />
        </div>
      </Card>

      <div id="task-list-container" className="grid grid-cols-1 gap-6">
        <Card className="shadow-sm border-[#007bff]/10">
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-[#007bff]" />
              <span className="ml-2 text-gray-600">Loading tasks...</span>
            </div>
          ) : (
            <>
              <TaskList 
                tasks={tasks} 
                onEdit={handleTaskEdit} 
                onDelete={handleTaskDelete} 
                onStatusChange={handleStatusChange} 
              />
              
              {/* Pagination settings */}
              <TaskPaginationSettings
                itemsPerPage={itemsPerPage}
                onItemsPerPageChange={handleItemsPerPageChange}
                totalItems={filteredTasks.length}
                currentPage={currentPage}
              />
              
              {/* Pagination controls */}
              {totalPages > 1 && (
                <TaskPagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </Card>
        
        {!isLoading && filteredTasks.length === 0 && (
          <div className="text-center py-10">
            <div className="text-gray-400 mb-2">No tasks match your filters</div>
            <Button 
              variant="outline" 
              onClick={resetFilters} 
              className="text-[#007bff] border-[#007bff]"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskTracker;
