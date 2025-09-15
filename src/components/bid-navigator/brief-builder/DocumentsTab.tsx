
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Plus, Send, Check, CheckSquare, Square } from 'lucide-react';
import { DocumentsTabProps } from './types';
import { formatDistanceToNow } from 'date-fns';
import CompileWizardDialog from './CompileWizardDialog';
import { toast } from 'sonner';

const DocumentsTab: React.FC<DocumentsTabProps> = ({
  documents,
  onDownload,
  onDeleteDocument,
  onCreateFirst,
  getDocumentDisplayName
}) => {
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const toggleDocumentSelection = (documentName: string) => {
    setSelectedDocuments(prev => 
      prev.includes(documentName)
        ? prev.filter(name => name !== documentName)
        : [...prev, documentName]
    );
  };

  const toggleSelectAll = () => {
    if (selectedDocuments.length === documents.length) {
      setSelectedDocuments([]);
    } else {
      setSelectedDocuments(documents.map(doc => doc.name));
    }
  };

  const getSelectedDocuments = () => {
    return documents.filter(doc => selectedDocuments.includes(doc.name));
  };

  const handleSendSuccess = () => {
    toast.success("Documents sent successfully via Compile Wizard.");
    setSelectedDocuments([]);
    setIsWizardOpen(false);
  };

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4 animate-fadeIn">
        <div className="rounded-full bg-gray-100 p-6 mb-4">
          <FileText className="h-12 w-12 text-[#004aad] opacity-70" />
        </div>
        <h3 className="text-xl font-medium text-gray-700">No documents yet</h3>
        <p className="text-gray-500 text-center max-w-md">
          Start creating professional documents for your proposals and capability statements.
        </p>
        <Button 
          onClick={onCreateFirst}
          className="mt-4 bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center gap-2"
        >
          <Plus className="h-4 w-4" /> Create Your First Document
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-lg text-[#004aad]">Your Generated Documents</h3>
        
        {selectedDocuments.length > 0 && (
          <Button 
            onClick={() => setIsWizardOpen(true)}
            className="bg-[#004aad] hover:bg-[#003a8a] text-white flex items-center gap-2"
            size="sm"
          >
            <Send className="h-4 w-4" /> Send Selected via Compile Wizard
          </Button>
        )}
      </div>
      
      {/* Selection header */}
      <div className="flex items-center mb-2 text-sm text-gray-600">
        <button 
          onClick={toggleSelectAll} 
          className="flex items-center gap-2 hover:text-[#004aad] transition-colors px-2 py-1"
        >
          {selectedDocuments.length === documents.length && documents.length > 0 ? (
            <CheckSquare className="h-4 w-4" />
          ) : (
            <Square className="h-4 w-4" />
          )}
          {selectedDocuments.length > 0 ? `Selected ${selectedDocuments.length} of ${documents.length}` : 'Select All'}
        </button>
      </div>
      
      <div className="border rounded-lg overflow-hidden">
        <div className="divide-y">
          {documents.map((doc, index) => (
            <div 
              key={doc.name + index} 
              className={`p-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fadeIn
                ${selectedDocuments.includes(doc.name) ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-3 flex-grow">
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => toggleDocumentSelection(doc.name)}
                    className="focus:outline-none"
                  >
                    {selectedDocuments.includes(doc.name) ? (
                      <CheckSquare className="h-5 w-5 text-[#007bff]" />
                    ) : (
                      <Square className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                  <div className="p-2 bg-[#f0f7ff] rounded flex-shrink-0">
                    <FileText className="h-6 w-6 text-[#007bff]" />
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-800">{doc.name}</h4>
                  <div className="flex flex-col xs:flex-row xs:items-center gap-2 text-sm text-gray-500 mt-1">
                    <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full text-xs">
                      {doc.type && getDocumentDisplayName(doc.type)}
                    </span>
                    <span className="text-gray-400 hidden xs:block">•</span>
                    <span>Created {formatDistanceToNow(doc.createdAt, { addSuffix: true })}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 ml-auto">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => onDeleteDocument(doc.name)}
                  className="text-gray-600 border-gray-300"
                >
                  Delete
                </Button>
                <Button 
                  onClick={() => onDownload(doc)} 
                  size="sm"
                  className="bg-[#007bff] hover:bg-[#0056b3] text-white"
                >
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CompileWizardDialog 
        isOpen={isWizardOpen} 
        onClose={() => setIsWizardOpen(false)}
        selectedDocuments={getSelectedDocuments()}
        onSendSuccess={handleSendSuccess}
      />
    </div>
  );
};

export default DocumentsTab;
