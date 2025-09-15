
import React, { useState } from 'react';
import { useUserManagement } from '@/hooks/user-management/use-user-management';
import UserManagementHeader from './user-management/UserManagementHeader';
import AddUserDialog from './user-management/AddUserDialog';
import UsersTable from './user-management/UsersTable';
import ActivityLogTable from './user-management/ActivityLogTable';
import { useUserForm } from './user-management/useUserForm';

const UserManagementSection: React.FC = () => {
  const {
    users,
    activityLog,
    isLoadingUsers,
    isLoadingActivity,
    isCreating,
    createUser,
    updateUser,
    deleteUser,
    toggleUserStatus
  } = useUserManagement();

  const {
    newUser,
    setNewUser,
    formErrors,
    validateForm,
    resetForm,
    setUserFromExisting
  } = useUserForm();

  const [showAddUserDialog, setShowAddUserDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  const handleSaveUser = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      if (editingUser) {
        await updateUser(editingUser.id, newUser);
        setEditingUser(null);
      } else {
        await createUser(newUser);
      }
      
      resetForm();
      setShowAddUserDialog(false);
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };
  
  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setUserFromExisting(user);
    setShowAddUserDialog(true);
  };
  
  const handleDeleteUser = async (userId: string, userName: string) => {
    if (window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      await deleteUser(userId);
    }
  };

  const handleCloseDialog = () => {
    setShowAddUserDialog(false);
    setEditingUser(null);
    resetForm();
  };

  const handleAddUser = () => {
    setShowAddUserDialog(true);
  };

  return (
    <div>
      <UserManagementHeader onAddUser={handleAddUser} />
      
      <AddUserDialog
        open={showAddUserDialog}
        onOpenChange={setShowAddUserDialog}
        editingUser={editingUser}
        newUser={newUser}
        formErrors={formErrors}
        isCreating={isCreating}
        onUserChange={setNewUser}
        onSave={handleSaveUser}
        onClose={handleCloseDialog}
      />
      
      <UsersTable
        users={users}
        isLoading={isLoadingUsers}
        onEditUser={handleEditUser}
        onDeleteUser={handleDeleteUser}
        onToggleStatus={toggleUserStatus}
      />
      
      <ActivityLogTable
        activityLog={activityLog}
        isLoading={isLoadingActivity}
      />
    </div>
  );
};

export default UserManagementSection;
