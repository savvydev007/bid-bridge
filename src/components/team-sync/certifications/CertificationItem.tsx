
import React from 'react';
import { format } from 'date-fns';
import { FileText, Edit, Check, X, Trash2 } from 'lucide-react';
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
} from '@/components/ui/alert-dialog';
import { Certification } from '@/hooks/use-certifications';

interface CertificationItemProps {
  cert: Certification;
  editingCertId: string | null;
  editingName: string;
  setEditingName: (name: string) => void;
  setEditingCertId: (id: string | null) => void;
  onSave: (id: string) => void;
  onDelete: (id: string) => void;
}

const CertificationItem: React.FC<CertificationItemProps> = ({ 
  cert, 
  editingCertId, 
  editingName, 
  setEditingName, 
  setEditingCertId, 
  onSave, 
  onDelete 
}) => {
  return (
    <div className="flex items-center justify-between p-3 rounded border">
      <div className="flex items-center flex-grow">
        <FileText className="w-5 h-5 mr-3 text-[#004aad]" />
        <div className="flex-grow">
          {editingCertId === cert.id ? (
            <div className="flex items-center gap-2">
              <Input
                value={editingName}
                onChange={(e) => setEditingName(e.target.value)}
                className="py-1 h-8"
                autoFocus
              />
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-green-600"
                onClick={() => onSave(cert.id)}
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0"
                onClick={() => setEditingCertId(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center">
              <p className="font-medium">{cert.name}</p>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-7 w-7 p-0 ml-2"
                onClick={() => {
                  setEditingCertId(cert.id);
                  setEditingName(cert.name);
                }}
              >
                <Edit className="h-3.5 w-3.5" />
                <span className="sr-only">Edit</span>
              </Button>
            </div>
          )}
          {cert.expiration_date && (
            <p className="text-sm text-gray-500">
              Expires: {format(new Date(cert.expiration_date), "PPP")}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {cert.file_url && (
          <a 
            href={cert.file_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            View
          </a>
        )}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete</span>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Certification</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this certification? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => onDelete(cert.id)}
                className="bg-red-500 hover:bg-red-600"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default CertificationItem;
