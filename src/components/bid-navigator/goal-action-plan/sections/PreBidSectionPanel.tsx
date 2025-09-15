
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { MapPin, Calendar, Clock, AlertCircle } from 'lucide-react';
import { FieldDetail } from '@/services/solicitation-analyzer/types';
import { SectionProps } from '../types';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

interface PreBidPanelProps extends SectionProps {
  // Any additional props specific to this component
}

// Helper to display field values with proper rendering for arrays and objects
const renderFieldValue = (field?: FieldDetail | null): React.ReactNode => {
  if (!field || field.value === null) return "Not specified";
  
  if (Array.isArray(field.value)) {
    if (field.value.length === 0) return "Not specified";
    
    // Check if it's an array of objects
    if (typeof field.value[0] === 'object') {
      return (
        <ul className="list-disc pl-5">
          {field.value.map((item: any, index: number) => (
            <li key={index}>
              {Object.entries(item).map(([key, value]) => (
                <span key={key}>{key}: {String(value)}</span>
              ))}
            </li>
          ))}
        </ul>
      );
    }
    
    // If it's an array of strings
    return (
      <ul className="list-disc pl-5">
        {field.value.map((item: any, index: number) => (
          <li key={index}>{String(item)}</li>
        ))}
      </ul>
    );
  }
  
  // If it's a string or other type, convert to string
  return String(field.value);
};

const PreBidSectionPanel: React.FC<PreBidPanelProps> = ({ 
  sectionData, 
  isLoading,
  canEdit,
  onPopulateSection,
  onRefreshSection
}) => {
  // Extract pre-bid meeting data from solicitation data
  const preBidData = sectionData?.solicitation?.preBid || {};
  const preBidRequired = renderFieldValue(preBidData.preBidMeetingRequired);
  const preBidLocation = renderFieldValue(preBidData.preBidLocation);
  const preBidDate = renderFieldValue(preBidData.date);
  const preBidTime = renderFieldValue(preBidData.time);
  const preBidRequirements = renderFieldValue(preBidData.preBidMeetingRequirements);
  const registrationInstructions = renderFieldValue(preBidData.registrationInstructions);

  const hasPreBidMeeting = preBidData && (
    preBidData.preBidMeetingRequired?.value || 
    preBidData.preBidLocation?.value || 
    preBidData.date?.value ||
    preBidData.time?.value
  );

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <Skeleton className="h-6 w-64" />
            <Skeleton className="h-24" />
            <Skeleton className="h-24" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Pre-Bid Meeting Information</h3>
            
            {canEdit && onRefreshSection && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onRefreshSection('section-4')}
                className="text-xs"
              >
                Refresh Section
              </Button>
            )}
          </div>
          
          {!hasPreBidMeeting ? (
            <Alert variant="default" className="bg-gray-50 border-gray-200">
              <AlertCircle className="h-4 w-4 text-gray-500" />
              <AlertDescription>
                No pre-bid meeting information was found in the solicitation document.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <div className="flex gap-3">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <div>
                      <h4 className="font-medium text-gray-800">Meeting Date & Time</h4>
                      <div className="mt-2 space-y-2">
                        <div>
                          <p className="text-sm text-gray-500">Date</p>
                          <p className="font-medium">{preBidDate}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Time</p>
                          <p className="font-medium">{preBidTime}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <div className="flex gap-3">
                    <MapPin className="h-5 w-5 text-blue-500" />
                    <div>
                      <h4 className="font-medium text-gray-800">Location</h4>
                      <div className="mt-2">
                        <p className="font-medium">{preBidLocation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-500">Is Pre-Bid Meeting Required?</h4>
                  <p className="font-medium">{preBidRequired}</p>
                </div>
                
                {preBidRequirements !== "Not specified" && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500">Meeting Requirements</h4>
                    <div className="mt-1 text-sm">{preBidRequirements}</div>
                  </div>
                )}
                
                {registrationInstructions !== "Not specified" && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-500">Registration Instructions</h4>
                    <div className="mt-1 text-sm">{registrationInstructions}</div>
                  </div>
                )}
                
                <Alert variant="default" className="bg-amber-50 border-amber-100 text-amber-800">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  <AlertDescription className="text-sm">
                    Pre-bid meetings are often mandatory. Failure to attend could disqualify your proposal.
                  </AlertDescription>
                </Alert>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PreBidSectionPanel;
