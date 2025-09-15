
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Clock, FileText, Info } from 'lucide-react';
import { ProcessingResult } from '@/hooks/use-document-processing';

interface ProcessedResultsDisplayProps {
  result: ProcessingResult;
  documentName?: string;
}

const ProcessedResultsDisplay: React.FC<ProcessedResultsDisplayProps> = ({ 
  result, 
  documentName 
}) => {
  const hasAnalysisContext = result?.contextAnalysis && result?.processingInfo;
  
  return (
    <Card className="w-full mt-6">
      <CardHeader>
        <CardTitle>Document Analysis Results</CardTitle>
        <CardDescription>
          Analysis of {documentName || 'uploaded document'}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Tabs defaultValue="summary">
          <TabsList className="mb-4">
            <TabsTrigger value="summary" className="flex items-center gap-1.5">
              <FileText className="h-4 w-4" />
              <span>Summary</span>
            </TabsTrigger>
            {hasAnalysisContext && (
              <TabsTrigger value="analysis" className="flex items-center gap-1.5">
                <Info className="h-4 w-4" />
                <span>Analysis Details</span>
              </TabsTrigger>
            )}
          </TabsList>
          
          <TabsContent value="summary">
            <Card>
              <CardContent className="p-4 space-y-4">
                {result.extractedData && (
                  <>
                    <div>
                      <h3 className="font-medium text-lg mb-2">Document Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                        {result.extractedData.title && (
                          <div>
                            <span className="text-muted-foreground">Title:</span>{" "}
                            <span className="font-medium">{result.extractedData.title}</span>
                          </div>
                        )}
                        
                        {result.extractedData.agency && (
                          <div>
                            <span className="text-muted-foreground">Agency:</span>{" "}
                            <span className="font-medium">{result.extractedData.agency}</span>
                          </div>
                        )}
                        
                        {result.extractedData.rfpNumber && (
                          <div>
                            <span className="text-muted-foreground">RFP Number:</span>{" "}
                            <span className="font-medium">{result.extractedData.rfpNumber}</span>
                          </div>
                        )}
                        
                        {result.extractedData.fileName && (
                          <div>
                            <span className="text-muted-foreground">File Name:</span>{" "}
                            <span className="font-medium">{result.extractedData.fileName}</span>
                          </div>
                        )}
                        
                        {result.projectId && (
                          <div>
                            <span className="text-muted-foreground">Project ID:</span>{" "}
                            <span className="font-medium">{result.projectId}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <p className="text-sm text-muted-foreground">
                        Your document has been processed successfully. 
                        You can now proceed to create a Goal Action Plan (GAP) or use 
                        the Response Wizard to help generate your proposal.
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          {hasAnalysisContext && (
            <TabsContent value="analysis">
              <Card>
                <CardContent className="p-4 space-y-4">
                  <div>
                    <h3 className="font-medium text-lg mb-2">Processing Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      {result.processingInfo?.claudeModel && (
                        <div>
                          <span className="text-muted-foreground">Claude Model:</span>{" "}
                          <span className="font-medium">{result.processingInfo.claudeModel}</span>
                        </div>
                      )}
                      
                      {result.processingInfo?.gptModel && (
                        <div>
                          <span className="text-muted-foreground">GPT Model:</span>{" "}
                          <span className="font-medium">{result.processingInfo.gptModel}</span>
                        </div>
                      )}
                      
                      {result.processingInfo?.processingTime && (
                        <div className="flex items-center">
                          <span className="text-muted-foreground">Processed:</span>{" "}
                          <Clock className="h-3 w-3 mx-1 text-muted-foreground" />
                          <span className="font-medium">
                            {new Date(result.processingInfo.processingTime).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {result.contextAnalysis && (
                    <div className="pt-2">
                      <h3 className="font-medium text-lg mb-2">Analysis Context</h3>
                      <ScrollArea className="h-[180px] rounded-md border p-4">
                        <p className="text-sm leading-relaxed">
                          {typeof result.contextAnalysis === 'string' 
                            ? result.contextAnalysis 
                            : result.contextAnalysis.summary}
                        </p>
                      </ScrollArea>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ProcessedResultsDisplay;
