
import React, { useState } from 'react';
import { Edit2, Download, Trash2, Check, X } from 'lucide-react';
import { TableCell, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { format } from 'date-fns';

interface Document {
  id: string;
  document_type: string;
  document_name: string;
  file_url: string;
  created_at: string;
}

interface DocumentItemProps {
  document: Document;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

const DocumentItem: React.FC<DocumentItemProps> = ({ 
  document, 
  onRename,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(document.document_name);
  
  const handleRename = () => {
    if (newName.trim() !== '') {
      onRename(document.id, newName);
      setIsEditing(false);
    }
  };
  
  const handleCancelEdit = () => {
    setNewName(document.document_name);
    setIsEditing(false);
  };

  return (
    <TableRow key={document.id}>
      <TableCell className="font-medium">
        {isEditing ? (
          <div className="flex items-center space-x-2">
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="h-8 w-full max-w-[250px]"
              autoFocus
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRename}
              className="h-8 w-8 p-0 text-green-600"
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCancelEdit}
              className="h-8 w-8 p-0 text-red-600"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <span className="max-w-[250px] truncate block">{document.document_name}</span>
        )}
      </TableCell>
      <TableCell>{document.document_type}</TableCell>
      <TableCell>
        {format(new Date(document.created_at), 'MMM d, yyyy')}
      </TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end items-center space-x-1">
          {!isEditing && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="h-8 w-8 p-0"
            >
              <Edit2 className="h-4 w-4 text-[#004aad]" />
              <span className="sr-only">Edit</span>
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.open(document.file_url, '_blank')}
            className="h-8 w-8 p-0"
          >
            <Download className="h-4 w-4 text-[#007bff]" />
            <span className="sr-only">Download</span>
          </Button>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-red-500 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Document</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete "{document.document_name}"? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(document.id)}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default DocumentItem;
