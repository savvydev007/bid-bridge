
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock } from 'lucide-react';

interface DigestEmailSettingsProps {
  emailDigest: string;
  setEmailDigest: (value: string) => void;
  emailSectionEnabled: boolean;
}

const DigestEmailSettings: React.FC<DigestEmailSettingsProps> = ({
  emailDigest,
  setEmailDigest,
  emailSectionEnabled
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="mr-2 h-5 w-5" />
          Digest Email Frequency
        </CardTitle>
        <CardDescription className="text-left">
          Receive a summary of all your activity
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Select 
          value={emailDigest || undefined} 
          onValueChange={setEmailDigest} 
          disabled={!emailSectionEnabled}
        >
          <SelectTrigger className="w-full max-w-xs">
            <SelectValue placeholder="Select frequency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="never">Never</SelectItem>
          </SelectContent>
        </Select>
      </CardContent>
    </Card>
  );
};

export default DigestEmailSettings;
