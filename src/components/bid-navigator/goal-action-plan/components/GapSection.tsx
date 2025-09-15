import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import { cn } from '@/lib/utils';
import { SmartSectionProps } from '../sections/types/section-props';

interface GapSectionComponentProps {
  section: {
    id: number;
    title: string;
    component: React.ComponentType<SmartSectionProps>;
  };
  analyzedData: any;
  isGenerating: boolean;
  isAdmin: boolean;
  isLocked: boolean;
  mainDocument: KnowledgeBankDocument | null;
  onRefreshSection: (sectionId: string) => Promise<void>;
}

export const GapSection: React.FC<GapSectionComponentProps> = ({
  section,
  analyzedData,
  isGenerating,
  isAdmin,
  isLocked,
  mainDocument,
  onRefreshSection,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };
  
  const handleRefreshSection = async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    try {
      await onRefreshSection(`${section.id}`);
    } catch (error) {
      console.error(`Error refreshing section ${section.id}:`, error);
    } finally {
      setIsRefreshing(false);
    }
  };
  
  const hasComponentData = () => {
    try {
      switch (section.id) {
        case 1: // Solicitation Details
          return !!analyzedData?.solicitation?.basic || !!analyzedData?.basicInformation;
        case 2: // Solicitation Overview
          return !!analyzedData?.solicitation?.basic?.summary || !!analyzedData?.basicInformation?.title;
        case 3: // Contact Details
          return !!analyzedData?.contactInformation?.contacts || !!analyzedData?.contacts;
        case 4: // Clarification Process
          return !!analyzedData?.submissionRequirements?.clarificationProcess || !!analyzedData?.clarificationProcess;
        case 5: // Bid Eligibility
          return !!analyzedData?.bidEligibility?.requirements || !!analyzedData?.eligibility;
        case 6: // Financial Overview
          return !!analyzedData?.termsAndConditions?.pricingInfo || !!analyzedData?.financialOverview;
        case 7: // Submission Format
          return !!analyzedData?.submissionRequirements?.format || !!analyzedData?.submissionFormat;
        case 8: // Submission Deadline
          return !!analyzedData?.importantDates?.submissionDeadline || 
                 !!analyzedData?.solicitation?.timeline?.submissionDeadline ||
                 !!analyzedData?.basicInformation?.dueDate;
        case 9: // Deliverables
          return !!analyzedData?.scopeOfWork?.requirements || !!analyzedData?.deliverables;
        case 10: // Pricing
          return !!analyzedData?.termsAndConditions?.pricingInfo || !!analyzedData?.pricing;
        case 11: // Forms
          return !!analyzedData?.submissionRequirements?.requiredForms || !!analyzedData?.forms;
        case 12: // Post Submission
          return !!analyzedData?.termsAndConditions?.postSubmission || !!analyzedData?.postSubmission;
        case 13: // Contract Terms
          return !!analyzedData?.contractTerms || !!analyzedData?.termsAndConditions;
        case 14: // Performance Metrics
          return !!analyzedData?.performanceMetrics || !!analyzedData?.kpis;
        case 15: // Past Incumbents
          return !!analyzedData?.pastIncumbents || !!analyzedData?.incumbents;
        case 16: // Appendices
          return !!analyzedData?.appendices || !!analyzedData?.attachments;
        default:
          return false;
      }
    } catch (error) {
      console.error(`Error checking component data for section ${section.id}:`, error);
      return false;
    }
  };
  
  const SectionComponent = section.component;
  const canRefresh = isAdmin && !isLocked && !isGenerating && mainDocument;
  const showContent = !isCollapsed && !isGenerating;

  // Prepare standardized props for the section component
  const sectionProps: SmartSectionProps = {
    data: analyzedData,
    mainDocument,
    sectionData: analyzedData,
    isLoading: isGenerating || isRefreshing,
    canEdit: isAdmin && !isLocked
  };

  return (
    <Card className={cn(
      "border border-gray-200",
      isCollapsed ? "hover:border-gray-300" : "hover:border-blue-200"
    )}>
      <CardHeader className="py-3 px-4 flex flex-row items-center justify-between cursor-pointer bg-gray-50" onClick={toggleCollapse}>
        <CardTitle className="text-lg font-medium flex items-center">
          <span className="text-gray-400 mr-2">{String(section.id).padStart(2, '0')}.</span>
          {section.title}
        </CardTitle>
        <div className="flex items-center gap-2">
          {canRefresh && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleRefreshSection();
              }}
              disabled={isRefreshing || isGenerating}
            >
              {isRefreshing ? (
                <Spinner className="h-4 w-4" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
            </Button>
          )}
          {isCollapsed ? (
            <ChevronDown className="h-5 w-5 text-gray-400" />
          ) : (
            <ChevronUp className="h-5 w-5 text-gray-400" />
          )}
        </div>
      </CardHeader>
      
      {showContent && (
        <CardContent className="p-4">
          {isGenerating ? (
            <div className="flex items-center justify-center py-8">
              <Spinner className="h-8 w-8 text-blue-500" />
            </div>
          ) : hasComponentData() ? (
            <SectionComponent {...sectionProps} />
          ) : (
            <div className="text-center py-4">
              <p className="text-gray-500">No data available for this section.</p>
              {canRefresh && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mt-2"
                  onClick={handleRefreshSection}
                  disabled={isRefreshing}
                >
                  {isRefreshing ? (
                    <>
                      <Spinner className="h-4 w-4 mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Analyze Section
                    </>
                  )}
                </Button>
              )}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};
