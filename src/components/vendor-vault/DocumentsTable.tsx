
import React, { useState } from 'react';
import { Document } from '@/types/vendor-vault';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreVertical, Download, Mail, Trash2, Eye } from 'lucide-react';
import { formatFileSize } from '@/lib/utils';
import { categorizeDocument } from './utils/documentCategories';
import { useBulkDelete } from '@/hooks/use-bulk-delete';
import BulkActionsToolbar from './BulkActionsToolbar';

interface DocumentsTableProps {
  documents: Document[];
  isLoading: boolean;
  onDelete?: (id: string) => Promise<void>;
  onUpdate?: (id: string, updates: Partial<Document>) => Promise<void>;
  onEmailDocuments?: (documents: Document[]) => void;
  onRefresh?: () => void;
}

const DocumentsTable: React.FC<DocumentsTableProps> = ({
  documents,
  isLoading,
  onDelete,
  onUpdate,
  onEmailDocuments,
  onRefresh
}) => {
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());
  const { deleteDocuments, deleteSingleDocument, isDeleting } = useBulkDelete();

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedDocuments(new Set(documents.map(doc => doc.id)));
    } else {
      setSelectedDocuments(new Set());
    }
  };

  const handleSelectDocument = (documentId: string, checked: boolean) => {
    const newSelection = new Set(selectedDocuments);
    if (checked) {
      newSelection.add(documentId);
    } else {
      newSelection.delete(documentId);
    }
    setSelectedDocuments(newSelection);
  };

  const handleBulkDelete = async () => {
    const documentIds = Array.from(selectedDocuments);
    const result = await deleteDocuments(documentIds);
    
    if (result.success) {
      setSelectedDocuments(new Set());
      if (onRefresh) {
        onRefresh();
      }
    }
  };

  const handleSingleDelete = async (documentId: string) => {
    const result = await deleteSingleDocument(documentId);
    
    if (result.success) {
      setSelectedDocuments(prev => {
        const newSet = new Set(prev);
        newSet.delete(documentId);
        return newSet;
      });
      if (onRefresh) {
        onRefresh();
      }
    }
  };

  const handleBulkEmail = () => {
    const selected = documents.filter(doc => selectedDocuments.has(doc.id));
    if (onEmailDocuments && selected.length > 0) {
      onEmailDocuments(selected);
      setSelectedDocuments(new Set());
    }
  };

  const handleBulkDownload = () => {
    const selected = documents.filter(doc => selectedDocuments.has(doc.id));
    selected.forEach(doc => {
      const link = window.document.createElement('a');
      link.href = doc.fileUrl;
      link.download = doc.fileName;
      link.click();
    });
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('image')) return '🖼️';
    if (fileType.includes('pdf')) return '📄';
    if (fileType.includes('word') || fileType.includes('document')) return '📝';
    return '📂';
  };

  const selectedCount = selectedDocuments.size;
  const allSelected = selectedCount === documents.length && documents.length > 0;
  const someSelected = selectedCount > 0 && selectedCount < documents.length;

  return (
    <div className="space-y-4">
      {/* Bulk Actions Toolbar */}
      <BulkActionsToolbar
        selectedCount={selectedCount}
        onDelete={handleBulkDelete}
        onEmail={handleBulkEmail}
        onDownload={handleBulkDownload}
        isDeleting={isDeleting}
      />

      {/* Documents Table */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">
                <Checkbox 
                  checked={allSelected} 
                  onCheckedChange={handleSelectAll}
                  ref={(el) => {
                    if (el) {
                      const button = el.querySelector('button') as HTMLButtonElement;
                      if (button) {
                        (button as any).indeterminate = someSelected;
                      }
                    }
                  }} 
                />
              </TableHead>
              <TableHead>Document</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Uploaded</TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {documents.map((document) => {
              const category = categorizeDocument(document);
              return (
                <TableRow key={document.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedDocuments.has(document.id)} 
                      onCheckedChange={(checked) => handleSelectDocument(document.id, checked as boolean)} 
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{getFileIcon(document.fileType)}</span>
                      <div>
                        <p className="font-medium">{document.name}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {document.fileType.split('/')[1]?.toUpperCase() || 'FILE'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {category === 'proposal' ? 'Cover Page Template' : 'General Document'}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatFileSize(document.fileSize)}</TableCell>
                  <TableCell>{new Date(document.uploadedAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent 
                        align="end" 
                        className="bg-white border border-gray-200 shadow-lg z-50 min-w-[160px]"
                      >
                        <DropdownMenuItem 
                          onClick={() => window.open(document.fileUrl, '_blank')}
                          className="hover:bg-gray-50 cursor-pointer"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => {
                            const link = window.document.createElement('a');
                            link.href = document.fileUrl;
                            link.download = document.fileName;
                            link.click();
                          }}
                          className="hover:bg-gray-50 cursor-pointer"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        {onEmailDocuments && (
                          <DropdownMenuItem 
                            onClick={() => onEmailDocuments([document])}
                            className="hover:bg-gray-50 cursor-pointer"
                          >
                            <Mail className="h-4 w-4 mr-2" />
                            Email
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                          onClick={() => handleSingleDelete(document.id)} 
                          className="text-red-600 hover:bg-red-50 cursor-pointer"
                          disabled={isDeleting}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          {isDeleting ? 'Deleting...' : 'Delete'}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DocumentsTable;
