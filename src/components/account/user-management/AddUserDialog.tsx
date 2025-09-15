
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { CreateUserData } from '@/hooks/user-management/use-user-management';

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingUser: any;
  newUser: CreateUserData;
  formErrors: {[key: string]: string};
  isCreating: boolean;
  onUserChange: (user: CreateUserData) => void;
  onSave: () => void;
  onClose: () => void;
}

const AddUserDialog: React.FC<AddUserDialogProps> = ({
  open,
  onOpenChange,
  editingUser,
  newUser,
  formErrors,
  isCreating,
  onUserChange,
  onSave,
  onClose
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-white border border-gray-200">
        <DialogHeader>
          <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
          <DialogDescription>
            {editingUser 
              ? 'Update user information.' 
              : 'Add a new user to your organization.'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input 
              id="name" 
              placeholder="Enter full name" 
              value={newUser.full_name} 
              onChange={(e) => onUserChange({...newUser, full_name: e.target.value})}
              className={formErrors.full_name ? 'border-red-500' : ''}
            />
            {formErrors.full_name && (
              <p className="text-sm text-red-500">{formErrors.full_name}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="Enter email address" 
              value={newUser.email} 
              onChange={(e) => onUserChange({...newUser, email: e.target.value})}
              className={formErrors.email ? 'border-red-500' : ''}
            />
            {formErrors.email && (
              <p className="text-sm text-red-500">{formErrors.email}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input 
              id="phone" 
              placeholder="Enter phone number" 
              value={newUser.phone} 
              onChange={(e) => onUserChange({...newUser, phone: e.target.value})} 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <div className="p-3 bg-gray-50 rounded-md border">
              <span className="text-sm font-medium">User</span>
              <p className="text-xs text-gray-500 mt-1">Standard user permissions</p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={onSave} 
            disabled={isCreating}
            className="bg-[#004aad] hover:bg-[#007bff] text-white"
          >
            {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {editingUser ? 'Update User' : 'Add User'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserDialog;
