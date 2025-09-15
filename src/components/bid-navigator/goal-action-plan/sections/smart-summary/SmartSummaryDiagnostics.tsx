
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface SmartSummaryDiagnosticsProps {
  documentId?: string;
  onRefresh?: () => void;
}

const SmartSummaryDiagnostics: React.FC<SmartSummaryDiagnosticsProps> = ({
  documentId,
  onRefresh
}) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const [jobStatus, setJobStatus] = React.useState<any>(null);

  const fetchJobStatus = async () => {
    if (!documentId) return;
    
    setIsLoading(true);
    try {
      // First try to get status directly from the edge function
      const { data, error } = await supabase.functions.invoke('check-summary-status', {
        body: { documentId }
      });
      
      if (error) throw error;
      setJobStatus(data?.data ? [data.data] : []);
    } catch (err) {
      console.error('Error fetching job status:', err);
      toast.error('Failed to fetch smart summary status');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshSummary = async () => {
    if (!documentId) return;
    
    setIsLoading(true);
    try {
      // Use the edge function to create a new job
      const { data, error } = await supabase.functions.invoke('initiate-smart-summary', {
        body: { documentId }
      });
      
      if (error) throw error;
      
      toast.success('Summary generation started');
      
      // Trigger the refresh callback if provided
      if (onRefresh) {
        onRefresh();
      }
      
      // Refresh job status
      fetchJobStatus();
    } catch (err) {
      console.error('Error initiating smart summary:', err);
      toast.error('Failed to initiate smart summary generation');
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (documentId) {
      fetchJobStatus();
    }
  }, [documentId]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Smart Summary Diagnostics</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center p-4">
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            <span>Loading status...</span>
          </div>
        ) : jobStatus && jobStatus.length > 0 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="font-medium">Status:</div>
              <div>{jobStatus[0]?.status || 'unknown'}</div>
              
              <div className="font-medium">Progress:</div>
              <div>{jobStatus[0]?.progress || 0}%</div>
              
              <div className="font-medium">Last Updated:</div>
              <div>{jobStatus[0]?.updated_at ? new Date(jobStatus[0].updated_at).toLocaleString() : 'N/A'}</div>
            </div>
            
            <Button 
              onClick={refreshSummary} 
              variant="outline" 
              size="sm"
              disabled={isLoading}
              className="w-full"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Regenerate Smart Summary
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center text-amber-500">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span>No smart summary has been generated yet</span>
            </div>
            
            <Button 
              onClick={refreshSummary} 
              variant="default" 
              size="sm"
              disabled={isLoading || !documentId}
              className="w-full"
            >
              Generate Smart Summary
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SmartSummaryDiagnostics;
