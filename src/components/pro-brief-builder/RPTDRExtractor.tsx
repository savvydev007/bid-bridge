
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface RPTDRExtractorProps {
  projectId: string;
  onExtracted: (data: any) => void;
  isExtracting: boolean;
  setIsExtracting: (extracting: boolean) => void;
}

const RPTDRExtractor: React.FC<RPTDRExtractorProps> = ({
  projectId,
  onExtracted,
  isExtracting,
  setIsExtracting
}) => {
  const [hasExistingData, setHasExistingData] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkForExistingData();
  }, [projectId]);

  const checkForExistingData = async () => {
    setIsLoading(true);
    try {
      const { data: gapData, error } = await supabase
        .from('goal_action_plans')
        .select('generated_data')
        .eq('bid_project_id', projectId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        console.error('Error checking for GAP data:', error);
        setHasExistingData(false);
        return;
      }

      if (gapData?.generated_data) {
        setHasExistingData(true);
        const parsedData = typeof gapData.generated_data === 'string' 
          ? JSON.parse(gapData.generated_data) 
          : gapData.generated_data;
        
        if (hasRequiredRPTDRFields(parsedData)) {
          onExtracted(extractRPTDRFields(parsedData));
        }
      } else {
        setHasExistingData(false);
      }
    } catch (err) {
      console.error('Error in checkForExistingData:', err);
      setHasExistingData(false);
    } finally {
      setIsLoading(false);
    }
  };

  const hasRequiredRPTDRFields = (data: any): boolean => {
    if (!data || typeof data !== 'object') return false;
    
    // Check for at least some of the required fields
    const hasBasicInfo = data.basicInformation && 
      (data.basicInformation.solicitationNumber || data.basicInformation.agency);
    const hasSubmissionRules = data.submissionRules?.data;
    const hasProposalStructure = data.proposalStructure?.data;
    const hasScopeOfWork = data.scopeOfWork?.data;
    const hasContactInfo = data.contactInformation?.data;

    return hasBasicInfo || hasSubmissionRules || hasProposalStructure || hasScopeOfWork || hasContactInfo;
  };

  const extractRPTDRFields = (data: any) => {
    // console.log('Extracting RPTDR fields from GAP data:', data);
    
    return {
      solicitationNumber: data.basicInformation?.solicitationNumber || 
                         data.basicInformation?.rfpNumber || 
                         'Not specified',
      issuingAgency: data.basicInformation?.agency || 
                    data.basicInformation?.issuingAgency || 
                    'Not specified',
      submissionInstructions: [
        ...(data.submissionRules?.data || []),
        ...(data.contactInformation?.data || [])
      ].filter(item => item && item.trim().length > 0),
      proposalStructure: (data.proposalStructure?.data || [])
        .filter(item => item && item.trim().length > 0),
      scopeOfWork: (data.scopeOfWork?.data || [])
        .filter(item => item && item.trim().length > 0)
    };
  };

  const handleGenerateRPTDR = async () => {
    // Dismiss any existing toasts first
    toast.dismiss();
    setIsExtracting(true);

    try {
      const loadingToast = toast.loading('Extracting RPTDR details from Goal Action Plan...');

      const { data: gapData, error: gapError } = await supabase
        .from('goal_action_plans')
        .select('generated_data')
        .eq('bid_project_id', projectId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (gapError) {
        toast.dismiss(loadingToast);
        throw new Error(`Error fetching GAP data: ${gapError.message}`);
      }

      if (!gapData?.generated_data) {
        toast.dismiss(loadingToast);
        throw new Error('No Goal Action Plan found for this project. Please generate a GAP first in the Bid Navigator.');
      }

      const parsedData = typeof gapData.generated_data === 'string' 
        ? JSON.parse(gapData.generated_data) 
        : gapData.generated_data;

      // console.log('Raw GAP data structure:', parsedData);

      const rptdrData = extractRPTDRFields(parsedData);
      // console.log('Extracted RPTDR data:', rptdrData);

      toast.dismiss(loadingToast);
      onExtracted(rptdrData);
      
      toast.success('RPTDR details extracted successfully!', {
        description: 'Ready to begin building your proposal'
      });
    } catch (error: any) {
      console.error('Error extracting RPTDR:', error);
      toast.error('Failed to extract RPTDR details', {
        description: error.message
      });
    } finally {
      setIsExtracting(false);
    }
  };

  if (isLoading) {
    return (
      <Card className="border border-gray-200 shadow-sm">
        <CardContent className="p-6 text-center">
          <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
          <p className="text-gray-600">Checking for existing data...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200 shadow-sm">
      <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
        <CardTitle className="text-[#004aad] text-xl">Generate RPTDR Details</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          <p className="text-base text-zinc-950 text-left">
            Extract the following details from your Goal Action Plan to begin building your proposal response:
          </p>
          
          <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1 text-left">
            <li>Solicitation Number</li>
            <li>Issuing Agency</li>
            <li>Submission Instructions / Technical Formatting Rules</li>
            <li>Proposal Types & Volume Structure</li>
            <li>Scope of Work / Deliverables</li>
          </ul>
          
          {hasExistingData ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 text-sm text-left">
                ✓ Goal Action Plan data found for this project
              </p>
            </div>
          ) : (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-800 text-sm text-left">
                ⚠ No Goal Action Plan found. Please generate a GAP first in the Bid Navigator.
              </p>
            </div>
          )}

          <Button 
            onClick={handleGenerateRPTDR} 
            disabled={isExtracting || !hasExistingData} 
            className="bg-[#007bff] hover:bg-[#007bff]/90 text-white"
          >
            {isExtracting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Extracting Details...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Generate RPTDR Details
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RPTDRExtractor;
