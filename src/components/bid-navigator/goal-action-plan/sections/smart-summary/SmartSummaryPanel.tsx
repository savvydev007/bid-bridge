
import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { SmartSummaryPanelProps, FlatSummaryData } from './types';

/**
 * SmartSummaryPanel - A component to display AI-generated summary data for a document.
 * Currently a placeholder - fetches data from smart_summaries table.
 */
const SmartSummaryPanel: React.FC<SmartSummaryPanelProps> = ({ 
  documentId,
  onDataGenerated 
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [summaryData, setSummaryData] = useState<FlatSummaryData>({});
  
  useEffect(() => {
    async function fetchSummaryData() {
      if (!documentId) {
        setIsLoading(false);
        return;
      }
      
      try {
        // Fetch from smart_summaries or fetch from a different table that exists
        const { data, error } = await supabase
          .from('smart_summaries')
          .select('summary_data')
          .eq('document_id', documentId)
          .single();
          
        if (error) {
          console.error('Error fetching summary data:', error);
          setIsLoading(false);
          return;
        }
        
        if (data && data.summary_data) {
          // Data could be already a parsed object or a JSON string
          const parsedData = typeof data.summary_data === 'string' 
            ? JSON.parse(data.summary_data) 
            : data.summary_data;
            
          // Check if the data is an object before setting it
          if (parsedData && typeof parsedData === 'object') {
            setSummaryData(parsedData as FlatSummaryData);
            
            // Pass the data to parent component if the callback exists
            if (onDataGenerated) {
              onDataGenerated(parsedData as Record<string, any>);
            }
          }
        }
      } catch (err) {
        console.error('Unexpected error in fetchSummaryData:', err);
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchSummaryData();
  }, [documentId, onDataGenerated]);

  if (isLoading) {
    return (
      <Card className="w-full">
        <CardContent className="p-6 flex justify-center items-center min-h-[200px]">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </CardContent>
      </Card>
    );
  }
  
  if (!documentId) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-gray-500">No document selected. Please select a document to view its summary.</p>
        </CardContent>
      </Card>
    );
  }
  
  const hasData = Object.keys(summaryData).length > 0;
  
  if (!hasData) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-gray-500">No summary data available for this document.</p>
        </CardContent>
      </Card>
    );
  }
  
  // For now, just show what data is available
  // This component will be enhanced later
  return (
    <Card>
      <CardContent className="p-6">
        <pre className="text-xs overflow-auto max-h-[400px] bg-gray-50 p-4 rounded-md">
          {JSON.stringify(summaryData, null, 2)}
        </pre>
      </CardContent>
    </Card>
  );
};

export default SmartSummaryPanel;
