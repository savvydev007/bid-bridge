
import React from 'react';
import { Loader2, FileText, User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { SmartMatchDocument } from '@/hooks/use-smart-match-document';

interface AnalyzeStepProps {
  profile: SmartMatchProfile | null;
  documentData: SmartMatchDocument;
  isAnalyzing: boolean;
  onAnalyze: () => Promise<void>;
  setStep: (step: 'profile' | 'upload' | 'analyze' | 'result') => void;
  currentStep: 'profile' | 'upload' | 'analyze' | 'result';
}

const AnalyzeStep: React.FC<AnalyzeStepProps> = ({
  profile,
  documentData,
  isAnalyzing,
  onAnalyze,
  setStep,
  currentStep
}) => {
  // Helper to format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    else return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  if (!profile || !documentData) {
    return (
      <div className="text-center p-8">
        <p>Missing required data. Please complete previous steps.</p>
        <div className="mt-4">
          <Button 
            variant="outline" 
            onClick={() => setStep('profile')}
            className="mr-2"
          >
            Go to Profile
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setStep('upload')}
          >
            Go to Upload
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Card className="mb-8 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">3. Run SMARTMatch Analysis</CardTitle>
        <CardDescription>
          Run the analysis to see how well this opportunity matches your company profile
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex justify-start items-center">
          <Button 
            variant="outline" 
            onClick={() => setStep('upload')}
            className="text-blue-600"
          >
            &larr; Back to Upload
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <div className="flex items-start">
              <FileText className="h-5 w-5 text-blue-500 mt-1 mr-2" />
              <div>
                <h3 className="font-medium">Document Details</h3>
                <p className="text-sm text-gray-600">{documentData.fileName}</p>
                <p className="text-xs text-gray-500">Size: {formatFileSize(documentData.fileSize)}</p>
                <p className="text-xs text-gray-500">
                  Content: {documentData.content ? 
                    `${documentData.content.length.toLocaleString()} characters` : 
                    'No text extracted'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <div className="flex items-start">
              <User className="h-5 w-5 text-green-500 mt-1 mr-2" />
              <div>
                <h3 className="font-medium">Company Profile</h3>
                <p className="text-sm text-gray-600">
                  Work Type: {profile.workType || 'Not specified'}
                </p>
                <p className="text-xs text-gray-500">
                  Locations: {profile.preferredLocations?.join(', ') || 'Any'}
                </p>
                <p className="text-xs text-gray-500">
                  NAICS: {profile.naicsCodes?.join(', ') || 'Not specified'}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center py-6">
          {isAnalyzing ? (
            <div className="flex flex-col items-center">
              <Loader2 className="h-12 w-12 text-blue-500 animate-spin mb-4" />
              <p className="font-medium text-gray-700">Analyzing match potential...</p>
              <p className="text-sm text-gray-500 mt-2">
                Our AI is evaluating your profile against the solicitation requirements.
              </p>
            </div>
          ) : (
            <>
              <p className="mb-4 text-gray-600">
                Click below to run the SMARTMatch analysis and see how well this opportunity aligns with your company profile.
              </p>
              <Button 
                onClick={onAnalyze}
                className="bg-[#007bff] hover:bg-[#0069d9] px-8 py-2 text-white font-medium"
                size="lg"
              >
                Run SMARTMatch Analysis
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalyzeStep;
