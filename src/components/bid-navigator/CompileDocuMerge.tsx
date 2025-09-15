
import React, { useState, useEffect } from 'react';
import { Layers, FileText, ArrowRight, Check, Download, RefreshCw, MoveVertical, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useBidNavigator } from '@/contexts/bid-navigator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';

interface DocumentItem {
  id: string;
  name: string;
  section: string;
  selected: boolean;
}

const CompileDocuMerge: React.FC = () => {
  const { 
    selectedProjectId, 
    knowledgeBankDocuments, 
    subscriptionLimits, 
    finalizeProject,
    isAuthorized 
  } = useBidNavigator();
  
  const [isCompiling, setIsCompiling] = useState(false);
  const [isCompiled, setIsCompiled] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('docx');
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  
  const [documents, setDocuments] = useState<DocumentItem[]>([
    { id: '1', name: 'Executive Summary.docx', section: 'summary', selected: true },
    { id: '2', name: 'Technical Approach.docx', section: 'technical', selected: true },
    { id: '3', name: 'Past Performance.docx', section: 'past', selected: true },
    { id: '4', name: 'Resumes.docx', section: 'team', selected: true },
    { id: '5', name: 'Pricing Information.xlsx', section: 'pricing', selected: true },
    { id: '6', name: 'Quality Control Plan.docx', section: 'quality', selected: false },
    { id: '7', name: 'Compliance Matrix.xlsx', section: 'compliance', selected: true }
  ]);
  
  // Load real documents from knowledge bank if available
  useEffect(() => {
    if (knowledgeBankDocuments.length > 0) {
      const mappedDocs: DocumentItem[] = knowledgeBankDocuments.map((doc, index) => ({
        id: doc.id,
        name: doc.file_name,
        section: doc.document_type.toLowerCase(),
        selected: true
      }));
      
      setDocuments(mappedDocs);
    }
  }, [knowledgeBankDocuments]);
  
  const handleToggleDocument = (id: string) => {
    setDocuments(docs => 
      docs.map(doc => 
        doc.id === id ? { ...doc, selected: !doc.selected } : doc
      )
    );
  };
  
  const handleCompileDocuments = async () => {
    if (!selectedProjectId) {
      toast.error('Please select a project to compile');
      return;
    }
    
    if (documents.filter(doc => doc.selected).length === 0) {
      toast.error('Please select at least one document to compile');
      return;
    }
    
    // Check if user is over their subscription limit
    if (subscriptionLimits && subscriptionLimits.projectsUsed >= subscriptionLimits.projectsLimit) {
      toast.error('You have reached your monthly compilation limit. Please upgrade your subscription to compile more projects.');
      return;
    }
    
    // Show confirmation dialog before finalizing
    setConfirmDialogOpen(true);
  };
  
  const handleConfirmCompile = async () => {
    setConfirmDialogOpen(false);
    setIsCompiling(true);
    
    // Simulate compilation process
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    // Finalize the project
    if (selectedProjectId) {
      const success = await finalizeProject(selectedProjectId);
      if (success) {
        setIsCompiling(false);
        setIsCompiled(true);
        toast.success('Documents compiled successfully and project finalized!');
      } else {
        setIsCompiling(false);
        toast.error('Failed to finalize project');
      }
    }
  };
  
  const handleDownload = () => {
    toast.success(`Final proposal downloaded as Complete_Proposal.${selectedFormat}`);
  };
  
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newDocs = [...documents];
    [newDocs[index], newDocs[index - 1]] = [newDocs[index - 1], newDocs[index]];
    setDocuments(newDocs);
  };
  
  const handleMoveDown = (index: number) => {
    if (index === documents.length - 1) return;
    const newDocs = [...documents];
    [newDocs[index], newDocs[index + 1]] = [newDocs[index + 1], newDocs[index]];
    setDocuments(newDocs);
  };
  
  // Check if user is authorized
  if (!isAuthorized) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>CompileDocuMerge</CardTitle>
          <CardDescription>
            Combine multiple documents into a single professional proposal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Authorization Required</AlertTitle>
            <AlertDescription>
              You must be logged in with appropriate permissions to use this feature.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }
  
  // Check if project is selected
  if (!selectedProjectId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>CompileDocuMerge</CardTitle>
          <CardDescription>
            Combine multiple documents into a single professional proposal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Project Required</AlertTitle>
            <AlertDescription>
              Please select a bid project to use the compilation feature.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>CompileDocuMerge</CardTitle>
        <CardDescription>
          Combine multiple documents into a single professional proposal
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {subscriptionLimits && (
            <Alert className={subscriptionLimits.projectsUsed >= subscriptionLimits.projectsLimit ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'}>
              <div className="flex items-center justify-between w-full">
                <div>
                  <AlertTitle>Subscription Limit</AlertTitle>
                  <AlertDescription>
                    You have used {subscriptionLimits.projectsUsed} of {subscriptionLimits.projectsLimit} projects this month.
                  </AlertDescription>
                </div>
                {subscriptionLimits.projectsUsed >= subscriptionLimits.projectsLimit && (
                  <Button size="sm" variant="outline" className="border-red-400 text-red-600">
                    Upgrade
                  </Button>
                )}
              </div>
            </Alert>
          )}
          
          {!isCompiled ? (
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="font-medium mb-3">Select Documents to Compile</h3>
                <div className="space-y-3">
                  {documents.map((doc, index) => (
                    <div 
                      key={doc.id}
                      className="flex items-center justify-between p-2 bg-white rounded-md border border-gray-200"
                    >
                      <div className="flex items-center">
                        <Checkbox 
                          id={`doc-${doc.id}`}
                          checked={doc.selected}
                          onCheckedChange={() => handleToggleDocument(doc.id)}
                          className="mr-3"
                        />
                        <div className="flex items-center">
                          <FileText className={`h-4 w-4 mr-2 ${doc.section === 'summary' ? 'text-blue-500' : 
                            doc.section === 'technical' ? 'text-green-500' : 
                            doc.section === 'past' ? 'text-purple-500' : 
                            doc.section === 'team' ? 'text-orange-500' : 
                            doc.section === 'pricing' ? 'text-red-500' : 
                            doc.section === 'quality' ? 'text-teal-500' : 'text-gray-500'}`} 
                          />
                          <Label htmlFor={`doc-${doc.id}`} className="text-sm cursor-pointer">
                            {doc.name}
                          </Label>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleMoveUp(index)}
                          disabled={index === 0}
                        >
                          <MoveVertical className="h-3 w-3 rotate-180" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => handleMoveDown(index)}
                          disabled={index === documents.length - 1}
                        >
                          <MoveVertical className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Output Format</label>
                  <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="docx">Microsoft Word (.docx)</SelectItem>
                      <SelectItem value="pdf">PDF Document (.pdf)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Compile Options</label>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <Checkbox id="add-toc" defaultChecked />
                      <label 
                        htmlFor="add-toc" 
                        className="ml-2 text-sm text-gray-700 cursor-pointer"
                      >
                        Generate table of contents
                      </label>
                    </div>
                    <div className="flex items-center">
                      <Checkbox id="add-page-numbers" defaultChecked />
                      <label 
                        htmlFor="add-page-numbers" 
                        className="ml-2 text-sm text-gray-700 cursor-pointer"
                      >
                        Add page numbers
                      </label>
                    </div>
                    <div className="flex items-center">
                      <Checkbox id="add-header-footer" defaultChecked />
                      <label 
                        htmlFor="add-header-footer" 
                        className="ml-2 text-sm text-gray-700 cursor-pointer"
                      >
                        Include header/footer
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-100">
                <div className="mb-4 md:mb-0">
                  <p className="text-sm font-medium text-[#004aad]">Ready to Compile</p>
                  <p className="text-xs text-gray-600">
                    {documents.filter(doc => doc.selected).length} documents selected
                  </p>
                </div>
                <Button 
                  onClick={handleCompileDocuments}
                  disabled={isCompiling || documents.filter(doc => doc.selected).length === 0}
                  className="bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center gap-2"
                >
                  {isCompiling ? (
                    <><RefreshCw className="h-4 w-4 animate-spin" /> Compiling...</>
                  ) : (
                    <>
                      Compile Documents
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-green-50 p-6 rounded-lg border border-green-200 text-center">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium text-green-800 mb-2">Compilation Complete!</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Your documents have been successfully merged into a single proposal document.
                </p>
                
                <Button 
                  onClick={handleDownload}
                  className="bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center justify-center gap-2 mx-auto"
                >
                  <Download className="h-4 w-4" />
                  Download Complete Proposal
                </Button>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-medium mb-3">Compilation Summary</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Combined {documents.filter(doc => doc.selected).length} documents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Output format: {selectedFormat.toUpperCase()}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Generated table of contents</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Added page numbers and headers/footers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5" />
                    <span>Applied consistent formatting throughout document</span>
                  </li>
                </ul>
              </div>
              
              <Button 
                onClick={() => setIsCompiled(false)}
                variant="outline"
                className="w-full"
              >
                Return to Document Selection
              </Button>
            </div>
          )}
          
          {/* Confirmation Dialog */}
          <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Finalize Project</DialogTitle>
                <DialogDescription>
                  Once compiled, this project will be finalized and cannot be modified. This will count towards your monthly project limit.
                </DialogDescription>
              </DialogHeader>
              <div className="pt-4 pb-2">
                <p className="text-sm text-gray-500">
                  Are you sure you want to compile and finalize this project?
                </p>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setConfirmDialogOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  className="bg-[#007bff] hover:bg-[#0056b3] text-white"
                  onClick={handleConfirmCompile}
                >
                  Compile and Finalize
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
};

export default CompileDocuMerge;
