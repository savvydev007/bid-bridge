import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Archive, Merge } from 'lucide-react';
interface CompletionScreenProps {
  proposalType: string;
  onComplete: (responses: Record<string, any>) => void;
  responses: Record<string, any>;
  onStartDocuMerge?: () => void;
  projectId?: string;
}
const CompletionScreen: React.FC<CompletionScreenProps> = ({
  proposalType,
  onComplete,
  responses,
  onStartDocuMerge,
  projectId
}) => {
  const renderReminder = () => {
    if (proposalType === 'technicalProposal') {
      return <Card className="mx-auto max-w-2xl mb-6 border-l-4 border-l-[#ffd700] bg-gradient-to-r from-[#ffd700]/5 to-transparent">
          
        </Card>;
    }
    if (proposalType === 'costProposal') {
      return <Card className="mx-auto max-w-2xl mb-6 border-l-4 border-l-[#ffd700] bg-gradient-to-r from-[#ffd700]/5 to-transparent">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Archive className="h-5 w-5 text-[#004aad] mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <h4 className="font-medium text-[#004aad] mb-2">🔹 Reminder</h4>
                <p className="text-sm text-gray-700">
                  Save any uploaded documents — including quotes, resumes, cost sheets, or charts — in your Vendor Vault. Clearly label each file and note which section it supports to ensure easy reuse across future proposals.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>;
    }
    return null;
  };
  return <div className="text-center py-8">
      <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
      <h3 className="text-lg font-medium mb-2">Section Complete!</h3>
      <p className="text-gray-600 mb-4">
        You've completed all questions for this proposal section.
      </p>
      
      {renderReminder()}
      
      <div className="flex flex-col gap-3 items-center">
        <Button onClick={() => onStartDocuMerge && onStartDocuMerge()} variant="outline" className="border-[#007bff] text-[#007bff] hover:bg-[#007bff] hover:text-white">
          <Merge className="h-4 w-4 mr-2" />
          Compile This Section
        </Button>
      </div>
    </div>;
};
export default CompletionScreen;