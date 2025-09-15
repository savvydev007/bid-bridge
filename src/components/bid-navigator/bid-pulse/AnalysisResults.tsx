
import React from 'react';
import { MessageSquare, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ToneAnalysisReport } from './types';

interface AnalysisResultsProps {
  report: ToneAnalysisReport;
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ report }) => {
  return (
    <div className="rounded-lg overflow-hidden border mb-6">
      <div className="bg-[#004aad]/5 p-4 border-b">
        <div className="flex items-center">
          <MessageSquare className="h-5 w-5 text-[#004aad] mr-2" />
          <h3 className="font-medium text-[#004aad]">Document Analysis Results</h3>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-3 rounded-md border">
            <div className="text-sm text-gray-500 mb-1">Detected Tone</div>
            <div className="font-medium text-[#004aad] capitalize">{report.dominantTone}</div>
          </div>
          <div className="bg-white p-3 rounded-md border">
            <div className="text-sm text-gray-500 mb-1">Formality Level</div>
            <div className="font-medium text-[#004aad]">{report.formalityLevel}%</div>
          </div>
          <div className="bg-white p-3 rounded-md border">
            <div className="text-sm text-gray-500 mb-1">Confidence Level</div>
            <div className="font-medium text-[#004aad]">{report.confidenceLevel}%</div>
          </div>
        </div>
        
        <div className="bg-white p-3 rounded-md border">
          <div className="text-sm font-medium mb-2">Tone Recommendations</div>
          <ul className="space-y-1">
            {report.recommendations.map((rec, index) => (
              <li key={index} className="text-sm flex items-start gap-2">
                <div className="min-w-4 mt-0.5">
                  <div className="h-4 w-4 rounded-full bg-[#ffd700] flex items-center justify-center text-[#004aad] font-bold text-[10px]">{index + 1}</div>
                </div>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-white p-3 rounded-md border">
          <div className="text-sm font-medium mb-2">Key Phrases from Document</div>
          <div className="space-y-2">
            {report.keyPhrases.map((phrase, index) => (
              <div key={index} className="text-sm italic text-gray-600 bg-gray-50 p-2 rounded-md">
                "{phrase}"
              </div>
            ))}
          </div>
        </div>
        
        <Alert className="bg-yellow-50 border-yellow-200">
          <AlertCircle className="h-4 w-4 text-yellow-700" />
          <AlertTitle className="text-yellow-800">BIDPulse Recommendation</AlertTitle>
          <AlertDescription className="text-yellow-700">
            Based on document analysis, we've preset the tone settings. You can adjust them below to fine-tune your response style.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
};

export default AnalysisResults;
