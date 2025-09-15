
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { FileText, MoreVertical, Pencil, Trash2, Download } from 'lucide-react';
import { formatFileSize } from '@/lib/utils';

interface Document {
  id: string;
  name: string;
  type: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadedAt: string;
}

interface DocumentsListProps {
  documents: Document[];
  isLoading: boolean;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

const DocumentsList: React.FC<DocumentsListProps> = ({
  documents,
  isLoading,
  onRename,
  onDelete
}) => {
  const [isRenaming, setIsRenaming] = useState<string | null>(null);
  const [newName, setNewName] = useState<string>('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleRenameClick = (id: string, currentName: string) => {
    setIsRenaming(id);
    setNewName(currentName);
  };

  const handleSaveRename = () => {
    if (isRenaming && newName.trim()) {
      onRename(isRenaming, newName);
      setIsRenaming(null);
    }
  };

  const handleCancelRename = () => {
    setIsRenaming(null);
    setNewName('');
  };

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm(id);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirm) {
      onDelete(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  const handleDownload = (fileUrl: string, fileName: string) => {
    // Create a temporary link element to trigger download
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('image')) {
      return '🖼️';
    } else if (fileType.includes('pdf')) {
      return '📄';
    } else if (fileType.includes('word') || fileType.includes('document')) {
      return '📝';
    } else {
      return '📂';
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#007bff]"></div>
      </div>;
  }

  if (documents.length === 0) {
    return <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-10">
          <FileText className="h-10 w-10 text-gray-400 mb-2" />
          <p className="text-gray-500 text-center">
            No documents uploaded yet
          </p>
        </CardContent>
      </Card>;
  }

  return <div className="space-y-4">
      {documents.map(doc => <Card key={doc.id} className="overflow-hidden">
          <CardHeader className="pb-2">
            {isRenaming === doc.id ? <div className="flex items-center gap-2">
                <Input value={newName} onChange={e => setNewName(e.target.value)} className="flex-1" autoFocus />
                <Button size="sm" onClick={handleSaveRename} className="bg-[#007bff] hover:bg-[#0056b3] text-white">
                  Save
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancelRename}>
                  Cancel
                </Button>
              </div> : <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{getFileIcon(doc.fileType)}</div>
                  <div>
                    <CardTitle className="text-lg font-semibold truncate max-w-xs">{doc.name}</CardTitle>
                    <CardDescription className="text-xs">
                      {formatFileSize(doc.fileSize)} • Uploaded on {new Date(doc.uploadedAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                </div>
                <div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-white">
                      <DropdownMenuItem onClick={() => handleDownload(doc.fileUrl, doc.fileName)} className="flex items-center gap-2">
                        <Download className="h-4 w-4" /> Download
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2" onClick={() => handleRenameClick(doc.id, doc.name)}>
                        <Pencil className="h-4 w-4" /> Rename
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2 text-red-600" onClick={() => handleDeleteClick(doc.id)}>
                        <Trash2 className="h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>}
          </CardHeader>
        </Card>)}
      
      <AlertDialog open={deleteConfirm !== null} onOpenChange={open => !open && setDeleteConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the document. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-600 text-white hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>;
};

export default DocumentsList;
