
import React from 'react';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, AlertCircle, Clock, ExternalLink, Download, FileText } from 'lucide-react';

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

interface EmailLogDetailsDialogProps {
  emailLog: EmailLog;
  isOpen: boolean;
  onClose: () => void;
}

export const EmailLogDetailsDialog: React.FC<EmailLogDetailsDialogProps> = ({
  emailLog,
  isOpen,
  onClose
}) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'failed':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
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

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getStatusIcon(emailLog.status)}
            Email Details
          </DialogTitle>
          <DialogDescription>
            Sent on {format(new Date(emailLog.sent_at), 'MMMM dd, yyyy at HH:mm')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status and Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Email Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Status</label>
                  <div className="flex items-center gap-2 mt-1">
                    {getStatusIcon(emailLog.status)}
                    {getStatusBadge(emailLog.status)}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Delivery Method</label>
                  <div className="flex items-center gap-2 mt-1">
                    {emailLog.delivery_method === 'links' ? (
                      <>
                        <ExternalLink className="h-4 w-4" />
                        <span>Download Links</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        <span>File Attachments</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Subject</label>
                <p className="mt-1 text-sm font-medium">{emailLog.subject}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Recipients</label>
                <div className="mt-1 space-y-1">
                  {emailLog.recipients.map((recipient, index) => (
                    <p key={index} className="text-sm text-gray-700">{recipient}</p>
                  ))}
                </div>
              </div>

              {emailLog.message && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Message</label>
                  <p className="mt-1 text-sm text-gray-700 whitespace-pre-wrap">{emailLog.message}</p>
                </div>
              )}

              {emailLog.error_message && (
                <div>
                  <label className="text-sm font-medium text-red-600">Error Message</label>
                  <p className="mt-1 text-sm text-red-700 bg-red-50 p-2 rounded border">
                    {emailLog.error_message}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Documents */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Documents Included ({emailLog.email_document_attachments.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {emailLog.email_document_attachments.map((doc, index) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="font-medium text-sm">{doc.document_name}</p>
                        <p className="text-xs text-gray-500">{formatFileSize(doc.file_size)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};
