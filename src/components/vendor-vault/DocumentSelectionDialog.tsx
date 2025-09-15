import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Document } from '@/types/vendor-vault';
import { FileText, Briefcase, File } from 'lucide-react';
import { getDocumentTypeLabel } from '@/utils/vendor-vault';

interface DocumentSelectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  documents: Document[];
  onEmailSelected: (selectedDocuments: Document[]) => void;
}

const DocumentSelectionDialog: React.FC<DocumentSelectionDialogProps> = ({
  isOpen,
  onClose,
  documents,
  onEmailSelected
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleToggleDocument = (documentId: string) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(documentId)) {
        newSet.delete(documentId);
      } else {
        newSet.add(documentId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    setSelectedIds(new Set(documents.map(doc => doc.id)));
  };

  const handleSelectNone = () => {
    setSelectedIds(new Set());
  };

  const handleEmailSelected = () => {
    const selectedDocuments = documents.filter(doc => selectedIds.has(doc.id));
    onEmailSelected(selectedDocuments);
    setSelectedIds(new Set());
    onClose();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getDocumentIcon = (doc: Document) => {
    if (doc.type.toLowerCase().includes('proposal')) {
      return <Briefcase className="h-5 w-5 text-green-600" />;
    }
    if (doc.fileType?.includes('pdf')) {
      return <FileText className="h-5 w-5 text-red-500" />;
    }
    if (doc.fileType?.includes('word') || doc.fileType?.includes('docx')) {
      return <FileText className="h-5 w-5 text-blue-500" />;
    }
    return <File className="h-5 w-5 text-gray-500" />;
  };

  const selectedCount = selectedIds.size;
  
  // Group documents by type
  const proposalDocuments = documents.filter(doc => 
    doc.type.toLowerCase().includes('proposal')
  );
  const otherDocuments = documents.filter(doc => 
    !doc.type.toLowerCase().includes('proposal')
  );

  const DocumentItem = ({ doc }: { doc: Document }) => (
    <div
      className={`flex items-center space-x-3 p-4 border rounded-lg transition-all duration-200 cursor-pointer hover:bg-gray-50 ${
        selectedIds.has(doc.id) 
          ? 'bg-blue-50 border-blue-200 shadow-sm' 
          : 'bg-white border-gray-200 hover:border-gray-300'
      }`}
      onClick={() => handleToggleDocument(doc.id)}
    >
      <Checkbox
        id={`doc-${doc.id}`}
        checked={selectedIds.has(doc.id)}
        onCheckedChange={() => handleToggleDocument(doc.id)}
        onClick={(e) => e.stopPropagation()}
        className="flex-shrink-0"
      />
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <div className="flex-shrink-0">
          {getDocumentIcon(doc)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-gray-900 text-sm truncate mb-1">
            {doc.name}
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium">
              {getDocumentTypeLabel(doc.type)}
            </span>
            <span>•</span>
            <span>{formatFileSize(doc.fileSize)}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0 pb-4">
          <DialogTitle className="text-xl font-semibold text-[#004aad]">
            Select Documents to Email
          </DialogTitle>
          <p className="text-sm text-gray-600 mt-2">
            Choose which documents you'd like to include in your email. You can select individual documents or use the bulk selection options below.
          </p>
        </DialogHeader>

        <div className="flex justify-between items-center py-3 border-b flex-shrink-0">
          <div className="text-sm text-gray-600">
            <span className="font-medium text-[#004aad]">{selectedCount}</span> of{' '}
            <span className="font-medium">{documents.length}</span> document{documents.length !== 1 ? 's' : ''} selected
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleSelectAll}
              className="text-xs"
            >
              Select All
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleSelectNone}
              className="text-xs"
            >
              Clear All
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-6 py-4">
            {documents.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FileText className="h-16 w-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg font-medium mb-2">No documents available</p>
                <p className="text-sm">Upload some documents first to email them.</p>
              </div>
            ) : (
              <>
                {/* Proposals Section */}
                {proposalDocuments.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-[#004aad] mb-3 flex items-center">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Completed Proposals ({proposalDocuments.length})
                    </h3>
                    <div className="space-y-2">
                      {proposalDocuments.map((doc) => (
                        <DocumentItem key={doc.id} doc={doc} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Other Documents Section */}
                {otherDocuments.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-[#004aad] mb-3 flex items-center">
                      <FileText className="h-4 w-4 mr-2" />
                      {proposalDocuments.length > 0 ? 'Other Documents' : 'Your Documents'} ({otherDocuments.length})
                    </h3>
                    <div className="space-y-2">
                      {otherDocuments.map((doc) => (
                        <DocumentItem key={doc.id} doc={doc} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </ScrollArea>

        <DialogFooter className="flex-shrink-0 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleEmailSelected}
            disabled={selectedCount === 0}
            className="bg-[#007bff] hover:bg-[#0056b3] text-white"
          >
            Email {selectedCount} Document{selectedCount !== 1 ? 's' : ''}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DocumentSelectionDialog;
