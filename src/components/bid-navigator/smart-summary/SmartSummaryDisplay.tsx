
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';
import { SmartSummaryCategory } from './SmartSummaryCategory';
import { isPdfContent } from '../utils/document-utils';
import { useSmartSummary } from '@/hooks/use-smart-summary';
import { FullSmartSummaryDocument } from '@/types/smart-summary';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface SmartSummaryDisplayProps {
  documentId: string;
  data: any;
  document?: FullSmartSummaryDocument | null;
  isLoading?: boolean;
}

const SmartSummaryDisplay: React.FC<SmartSummaryDisplayProps> = ({ 
  documentId, 
  data, 
  document, 
  isLoading = false 
}) => {
  const [activeTab, setActiveTab] = useState('all');
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const { generateSummary } = useSmartSummary({ documentId });
  
  // Check if the data is raw PDF content
  const isRawPdfData = data?.isPdfData || 
    (data?.content && typeof data.content === 'string' && isPdfContent(data.content)) ||
    (data?.basicInfo?.title && typeof data.basicInfo.title === 'string' && data.basicInfo.title.includes('/Type/Catalog'));

  // Toggle section expansion
  const toggleSection = (section: string) => {
    if (expandedSections.includes(section)) {
      setExpandedSections(expandedSections.filter(s => s !== section));
    } else {
      setExpandedSections([...expandedSections, section]);
    }
  };
  
  // Group categories into tabs
  const categorizeData = () => {
    if (!data) return { core: [], timelines: [], submissions: [], other: [] };
    
    const categories = Object.keys(data);
    
    const core = categories.filter(cat => 
      cat.includes('Overview') || 
      cat.includes('Basic') || 
      cat.includes('Eligibility')
    );
    
    const timelines = categories.filter(cat => 
      cat.includes('Timeline') || 
      cat.includes('Date') ||
      cat.includes('Deadline')
    );
    
    const submissions = categories.filter(cat => 
      cat.includes('Submission') || 
      cat.includes('Proposal') ||
      cat.includes('Format')
    );
    
    // Any categories not in the above groups
    const other = categories.filter(cat => 
      !core.includes(cat) && 
      !timelines.includes(cat) && 
      !submissions.includes(cat)
    );
    
    return { core, timelines, submissions, other };
  };
  
  const { core, timelines, submissions, other } = categorizeData();
  
  // If it's raw PDF data, show an error message with retry option
  if (isRawPdfData) {
    return (
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Document Analysis Issues</CardTitle>
          <CardDescription>
            The document appears to contain raw PDF data that couldn't be properly processed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive" className="mb-4">
            <AlertTitle>PDF Extraction Error</AlertTitle>
            <AlertDescription>
              We encountered an issue extracting content from your PDF. This usually happens when the PDF contains complex formatting or is secured against text extraction.
            </AlertDescription>
          </Alert>
          
          <Button 
            onClick={() => {
              toast.info('Regenerating summary with improved PDF processing...');
              generateSummary(true);
            }}
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            {isLoading ? 'Processing...' : 'Try Advanced Extraction'}
          </Button>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Document Smart Summary</CardTitle>
        <CardDescription>
          AI-generated summary of key document information
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-5 mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="core">Core</TabsTrigger>
            <TabsTrigger value="timelines">Timelines</TabsTrigger>
            <TabsTrigger value="submissions">Submissions</TabsTrigger>
            <TabsTrigger value="other">Other</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-6">
            {Object.keys(data || {}).map((category) => (
              <div key={category} className="border border-gray-100 rounded-md p-4">
                <div 
                  className="flex justify-between items-center cursor-pointer mb-2"
                  onClick={() => toggleSection(category)}
                >
                  <h3 className="text-lg font-medium">{category}</h3>
                  <Button variant="ghost" size="sm" className="p-1 h-auto">
                    {expandedSections.includes(category) ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                </div>
                
                {(expandedSections.includes(category) || true) && (
                  <div>
                    {data[category].summary && (
                      <p className="text-gray-700 mb-3">{data[category].summary}</p>
                    )}
                    {data[category].keywords && data[category].keywords.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {data[category].keywords.map((keyword: string, idx: number) => (
                          <span 
                            key={idx} 
                            className="bg-blue-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-full"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </TabsContent>
          
          <TabsContent value="core" className="space-y-6">
            {core.map((category) => (
              <SmartSummaryCategory 
                key={category}
                title={category} 
                data={{ Summary: data[category].summary }}
                list={data[category].keywords}
              />
            ))}
            {core.length === 0 && (
              <p className="text-gray-500 text-center p-4">No core information available</p>
            )}
          </TabsContent>
          
          <TabsContent value="timelines" className="space-y-6">
            {timelines.map((category) => (
              <SmartSummaryCategory 
                key={category}
                title={category} 
                data={{ Summary: data[category].summary }}
                list={data[category].keywords}
              />
            ))}
            {timelines.length === 0 && (
              <p className="text-gray-500 text-center p-4">No timeline information available</p>
            )}
          </TabsContent>
          
          <TabsContent value="submissions" className="space-y-6">
            {submissions.map((category) => (
              <SmartSummaryCategory 
                key={category}
                title={category} 
                data={{ Summary: data[category].summary }}
                list={data[category].keywords}
              />
            ))}
            {submissions.length === 0 && (
              <p className="text-gray-500 text-center p-4">No submission information available</p>
            )}
          </TabsContent>
          
          <TabsContent value="other" className="space-y-6">
            {other.map((category) => (
              <SmartSummaryCategory 
                key={category}
                title={category} 
                data={{ Summary: data[category].summary }}
                list={data[category].keywords}
              />
            ))}
            {other.length === 0 && (
              <p className="text-gray-500 text-center p-4">No additional information available</p>
            )}
          </TabsContent>
        </Tabs>
        
        <div className="flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => generateSummary(true)}
            disabled={isLoading}
            className="flex items-center gap-1"
          >
            <RefreshCw className="h-3 w-3" />
            Refresh All
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartSummaryDisplay;
