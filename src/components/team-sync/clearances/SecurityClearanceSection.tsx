
import React from 'react';
import { Shield } from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import ClearanceForm from './ClearanceForm';
import ClearancesList from './ClearancesList';
import { CLEARANCE_OPTIONS } from '@/types/team-sync';

interface SecurityClearanceSectionProps {
  teamMemberId: string | null;
  inBasicInfo?: boolean;
}

const SecurityClearanceSection: React.FC<SecurityClearanceSectionProps> = ({ 
  teamMemberId,
  inBasicInfo = false
}) => {
  if (!teamMemberId) {
    return inBasicInfo ? (
      <div className="text-gray-500">
        Save the basic information first to add security clearances.
      </div>
    ) : (
      <Card>
        <CardHeader>
          <CardTitle>Security Clearances</CardTitle>
          <CardDescription>
            Save the basic information first to add security clearances.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const content = (
    <div className="space-y-6">
      <ClearanceForm teamMemberId={teamMemberId} />
      <ClearancesList teamMemberId={teamMemberId} />
    </div>
  );

  if (inBasicInfo) {
    return content;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shield className="w-5 h-5 mr-2 text-[#004aad]" />
          Security Clearances
        </CardTitle>
        <CardDescription>
          Add security clearance information for this team member
        </CardDescription>
      </CardHeader>
      <CardContent>
        {content}
      </CardContent>
    </Card>
  );
};

export default SecurityClearanceSection;
