
import React from 'react';
import { Shield, RefreshCw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useBidGuardian } from '../bid-guardian/useBidGuardian';

interface BIDGuardianPreviewProps {
  documentType: string;
}

const BIDGuardianPreview: React.FC<BIDGuardianPreviewProps> = ({ documentType }) => {
  const { 
    isAnalyzing, 
    isAnalyzed, 
    scoreData, 
    handleAnalyze,
    getOverallScore
  } = useBidGuardian();
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-all duration-300 animate-fadeIn">
      <h3 className="font-medium mb-4 text-[#004aad] text-lg flex items-center gap-2">
        <Shield className="h-5 w-5 text-[#004aad]" />
        BIDGuardian
      </h3>
      
      {!isAnalyzed ? (
        <div className="space-y-4">
          <p className="text-gray-600">
            Automatically check your {documentType} against industry best practices and compliance requirements.
          </p>
          
          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full bg-[#007bff] hover:bg-[#0056b3] text-white flex items-center justify-center gap-2 mt-4"
          >
            {isAnalyzing ? (
              <><RefreshCw className="h-4 w-4 animate-spin" /> Analyzing...</>
            ) : (
              <>Run Quality Check</>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Overall Quality Score</span>
            <span className="text-lg font-bold text-[#004aad]">{getOverallScore()}%</span>
          </div>
          
          <Progress value={getOverallScore()} className="h-2.5 bg-gray-100" />
          
          <div className="space-y-3 mt-4">
            {scoreData.slice(0, 3).map((category, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-600">{category.name}</span>
                  <span className="text-xs font-medium">
                    {category.score}/{category.maxScore}
                  </span>
                </div>
                <Progress 
                  value={(category.score / category.maxScore) * 100} 
                  className="h-1.5 bg-gray-100" 
                />
              </div>
            ))}
          </div>
          
          {scoreData.some(category => category.issues.length > 0) && (
            <div className="mt-2 p-2 bg-yellow-50 border border-yellow-100 rounded text-sm">
              <div className="flex items-center gap-1.5 mb-1">
                <AlertCircle className="h-3.5 w-3.5 text-yellow-500" />
                <span className="font-medium text-yellow-700">Improvement Suggestions</span>
              </div>
              <ul className="pl-5 text-xs text-gray-600 list-disc space-y-1 mt-1">
                {scoreData.flatMap(category => 
                  category.issues.slice(0, 1).map((issue, i) => (
                    <li key={`${category.name}-${i}`}>{issue}</li>
                  ))
                ).slice(0, 3)}
              </ul>
            </div>
          )}
          
          <Button
            onClick={handleAnalyze}
            size="sm"
            variant="outline"
            className="w-full mt-2 border-[#007bff] text-[#007bff] hover:bg-[#007bff]/10"
          >
            Re-analyze
          </Button>
        </div>
      )}
      
      <div className="pt-4 mt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#ffd700] animate-pulse"></span>
          BIDGuardian AI quality analysis helps improve document success rates
        </p>
      </div>
    </div>
  );
};

export default BIDGuardianPreview;
