
import React, { useState } from 'react';
import { Document } from '@/types/vendor-vault';
import DocumentsTable from './DocumentsTable';
import StorageSummaryCard from './StorageSummaryCard';
import DocumentTypeFilter from './DocumentTypeFilter';
import { filterDocumentsByType, getDocumentCounts } from './utils/documentCategories';
import { LoaderCircle } from 'lucide-react';
import { 
  Pagination, 
  PaginationContent, 
  PaginationEllipsis, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";

interface DocumentsListProps {
  documents: Document[];
  isLoading: boolean;
  onDelete?: (id: string) => Promise<void>;
  onDownload?: (document: Document) => Promise<void>;
  onEmailDocuments?: (documents: Document[]) => void;
  onPageChange?: (page: number) => void;
  onRefresh?: () => Promise<void>;
  totalPages?: number;
  currentPage?: number;
}

const DocumentsList: React.FC<DocumentsListProps> = ({ 
  documents, 
  isLoading,
  onDelete,
  onDownload,
  onEmailDocuments,
  onPageChange,
  onRefresh,
  totalPages = 1,
  currentPage = 1
}) => {
  const [documentTypeFilter, setDocumentTypeFilter] = useState<'all' | 'proposals' | 'general'>('all');

  // Filter documents based on selected type
  const filteredDocuments = filterDocumentsByType(documents, documentTypeFilter);
  
  // Get document counts
  const { proposalCount, generalCount, totalCount } = getDocumentCounts(documents);

  // Calculate storage totals for filtered documents
  const storageStats = React.useMemo(() => {
    const totalBytes = filteredDocuments.reduce((sum, doc) => sum + doc.fileSize, 0);
    return {
      totalDocuments: filteredDocuments.length,
      totalBytes
    };
  }, [filteredDocuments]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoaderCircle className="h-8 w-8 animate-spin text-[#007bff]" />
      </div>
    );
  }

  if (!documents || documents.length === 0) {
    return (
      <div className="space-y-4">
        <StorageSummaryCard totalDocuments={0} totalBytes={0} />
        <div className="text-center py-12 border rounded-md bg-gray-50">
          <p className="text-gray-500">No documents found</p>
          <p className="text-sm text-gray-400 mt-1">Upload a document to get started</p>
        </div>
      </div>
    );
  }

  const handlePageChange = (page: number) => {
    if (onPageChange && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  // Generate an array of page numbers to display
  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    
    if (currentPage <= 3) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    
    if (currentPage >= totalPages - 2) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

  // Mock functions for DocumentsTable since we're using a different pattern
  const handleDelete = async (id: string) => {
    if (onDelete) {
      await onDelete(id);
    }
  };

  const handleUpdate = async (id: string, updates: Partial<Document>) => {
    // This would need to be implemented if rename functionality is needed
    // console.log('Update document:', id, updates);
  };

  return (
    <div className="space-y-4">
      {/* Storage Summary */}
      <StorageSummaryCard 
        totalDocuments={storageStats.totalDocuments} 
        totalBytes={storageStats.totalBytes} 
      />

      {/* Document Type Filter */}
      <DocumentTypeFilter
        activeFilter={documentTypeFilter}
        onFilterChange={setDocumentTypeFilter}
        proposalCount={proposalCount}
        generalCount={generalCount}
        totalCount={totalCount}
      />

      {/* Current Filter Info */}
      {documentTypeFilter !== 'all' && (
        <div className="text-sm text-gray-600 mb-4">
          Showing {filteredDocuments.length} {documentTypeFilter === 'proposals' ? 'proposal' : 'general'} document{filteredDocuments.length !== 1 ? 's' : ''}
        </div>
      )}

      {/* Documents Table with Filtered Results */}
      <DocumentsTable
        documents={filteredDocuments}
        isLoading={false}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
        onEmailDocuments={onEmailDocuments}
        onRefresh={onRefresh}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => handlePageChange(currentPage - 1)}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  aria-disabled={currentPage === 1}
                />
              </PaginationItem>
              
              {getPageNumbers().map((page, index) => (
                <PaginationItem key={index}>
                  {page === '...' ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink 
                      isActive={page === currentPage}
                      onClick={() => handlePageChange(page as number)}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
              
              <PaginationItem>
                <PaginationNext 
                  onClick={() => handlePageChange(currentPage + 1)}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  aria-disabled={currentPage === totalPages}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default DocumentsList;
