
import React, { useState } from 'react';
import { useEmailActivity } from './hooks/useEmailActivity';
import { EmailActivityTable } from './EmailActivityTable';
import { EmailActivityFilters } from './EmailActivityFilters';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, TrendingUp, AlertCircle, Clock } from 'lucide-react';

interface EmailActivityTabProps {}

const EmailActivityTab: React.FC<EmailActivityTabProps> = () => {
  const [filters, setFilters] = useState({
    dateRange: '',
    status: '',
    deliveryMethod: '',
    search: ''
  });

  const { emailLogs, isLoading, error, refetch } = useEmailActivity(filters);

  if (error) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Email Activity</h3>
        <p className="text-gray-600">Unable to load email activity logs. Please try again.</p>
      </div>
    );
  }

  const stats = emailLogs ? {
    total: emailLogs.length,
    sent: emailLogs.filter(log => log.status === 'sent').length,
    failed: emailLogs.filter(log => log.status === 'failed').length,
    pending: emailLogs.filter(log => log.status === 'pending').length
  } : { total: 0, sent: 0, failed: 0, pending: 0 };

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Mail className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Emails</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Sent Successfully</p>
                <p className="text-2xl font-bold text-gray-900">{stats.sent}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Failed</p>
                <p className="text-2xl font-bold text-gray-900">{stats.failed}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <EmailActivityFilters filters={filters} onFiltersChange={setFilters} />

      {/* Email Activity Table */}
      <Card>
        <CardHeader>
          <CardTitle>Email Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          <EmailActivityTable 
            emailLogs={emailLogs || []} 
            isLoading={isLoading}
            onRefresh={refetch}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default EmailActivityTab;
