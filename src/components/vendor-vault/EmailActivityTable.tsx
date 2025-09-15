
import React, { useState } from 'react';
import { format } from 'date-fns';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Pagination, 
  PaginationContent, 
  PaginationEllipsis, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from '@/components/ui/pagination';
import { Eye, RefreshCw, Download, ExternalLink, AlertCircle, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { EmailLogDetailsDialog } from './EmailLogDetailsDialog';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface EmailLog {
  id: string;
  recipients: string[];
  subject: string;
  message?: string;
  delivery_method: 'links' | 'attachments';
  status: 'sent' | 'failed' | 'pending';
  error_message?: string;
  sent_at: string;
  email_document_attachments: Array<{
    id: string;
    document_name: string;
    file_size: number;
  }>;
}

interface EmailActivityTableProps {
  emailLogs: EmailLog[];
  isLoading: boolean;
  onRefresh: () => void;
}

export const EmailActivityTable: React.FC<EmailActivityTableProps> = ({
  emailLogs,
  isLoading,
  onRefresh
}) => {
  const [selectedLog, setSelectedLog] = useState<EmailLog | null>(null);
  const [deleteLog, setDeleteLog] = useState<EmailLog | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();

  // Calculate pagination
  const totalItems = emailLogs.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLogs = emailLogs.slice(startIndex, endIndex);

  // Reset to first page when items per page changes
  const handleItemsPerPageChange = (value: string) => {
    setItemsPerPage(parseInt(value));
    setCurrentPage(1);
  };

  const handleDeleteEmail = async () => {
    if (!deleteLog) return;

    try {
      setIsDeleting(true);

      // Delete the email log and related attachments
      const { error } = await supabase
        .from('email_logs')
        .delete()
        .eq('id', deleteLog.id);

      if (error) throw error;

      toast({
        title: "✅ Email deleted successfully",
        description: "The email log has been removed from your activity history.",
        variant: "default",
      });

      // Refresh the email logs
      onRefresh();
      setDeleteLog(null);
    } catch (error: any) {
      console.error('Error deleting email:', error);
      toast({
        title: "❌ Failed to delete email",
        description: error.message || "An error occurred while deleting the email.",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('ellipsis');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('ellipsis');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('ellipsis');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      sent: 'default',
      failed: 'destructive',
      pending: 'secondary'
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const formatRecipients = (recipients: string[]) => {
    if (recipients.length === 1) {
      return recipients[0];
    }
    return `${recipients[0]} + ${recipients.length - 1} more`;
  };

  const formatDocuments = (attachments: EmailLog['email_document_attachments']) => {
    const totalSize = attachments.reduce((sum, doc) => sum + doc.file_size, 0);
    const formatSize = (bytes: number) => {
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(1024));
      return `${(bytes / Math.pow(1024, i)).toFixed(1)}${sizes[i]}`;
    };
    
    return `${attachments.length} doc${attachments.length !== 1 ? 's' : ''} (${formatSize(totalSize)})`;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-16 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (emailLogs.length === 0) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400">
            <RefreshCw className="h-12 w-12" />
          </div>
          <h3 className="mt-2 text-sm font-semibold text-gray-900">No email activity</h3>
          <p className="mt-1 text-sm text-gray-500">
            No emails have been sent yet. Start sharing documents to see activity here.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <>
      {/* Pagination Controls - Top */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Show</span>
          <Select value={itemsPerPage.toString()} onValueChange={handleItemsPerPageChange}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="15">15</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-gray-600">items per page</span>
        </div>
        
        <div className="text-sm text-gray-600">
          Showing {startIndex + 1} to {Math.min(endIndex, totalItems)} of {totalItems} entries
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date/Time</TableHead>
              <TableHead>Recipients</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Documents</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-mono text-sm">
                  {format(new Date(log.sent_at), 'MMM dd, yyyy h:mm a')}
                </TableCell>
                <TableCell>
                  <div className="max-w-[200px] truncate" title={log.recipients.join(', ')}>
                    {formatRecipients(log.recipients)}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="max-w-[250px] truncate" title={log.subject}>
                    {log.subject}
                  </div>
                </TableCell>
                <TableCell>
                  {formatDocuments(log.email_document_attachments)}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {log.delivery_method === 'links' ? (
                      <>
                        <ExternalLink className="h-4 w-4" />
                        <span>Links</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        <span>Attachments</span>
                      </>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {getStatusIcon(log.status)}
                    {getStatusBadge(log.status)}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedLog(log)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setDeleteLog(log)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Controls - Bottom */}
      {totalPages > 1 && (
        <div className="mt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPage > 1) setCurrentPage(currentPage - 1);
                  }}
                  className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                />
              </PaginationItem>
              
              {getPageNumbers().map((page, index) => (
                <PaginationItem key={index}>
                  {page === 'ellipsis' ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage(page as number);
                      }}
                      isActive={currentPage === page}
                    >
                      {page}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
              
              <PaginationItem>
                <PaginationNext 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                  }}
                  className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}

      {/* Email Details Dialog */}
      {selectedLog && (
        <EmailLogDetailsDialog
          emailLog={selectedLog}
          isOpen={!!selectedLog}
          onClose={() => setSelectedLog(null)}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteLog} onOpenChange={() => setDeleteLog(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Email Log</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this email log? This action cannot be undone.
              <br /><br />
              <strong>Subject:</strong> {deleteLog?.subject}
              <br />
              <strong>Recipients:</strong> {deleteLog?.recipients.join(', ')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteEmail}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
