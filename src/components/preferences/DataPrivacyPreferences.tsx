
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Database, Download } from 'lucide-react';

interface DataPrivacyPreferencesProps {
  user?: { name?: string; email?: string };
}

const DataPrivacyPreferences: React.FC<DataPrivacyPreferencesProps> = ({ user }) => {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  
  const handleSavePreferences = async () => {
    setSaving(true);
    try {
      // Simulate saving to backend - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Data & Privacy Preferences Saved",
        description: "Your data and privacy preferences have been updated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save data & privacy preferences. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };
  
  const handleDownloadData = async () => {
    setDownloading(true);
    try {
      // Simulate download process - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Data Download Requested",
        description: "Your data download has been initiated. You will receive a notification when it's ready.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to initiate data download. Please try again.",
        variant: "destructive"
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Data & Privacy Preferences</h2>
      
      <div className="space-y-6">
        {/* Download User Data */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="mr-2 h-5 w-5" />
              Your Data
            </CardTitle>
            <CardDescription>
              Access and download your information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm">You can request a download of all your personal data stored in our system. This includes profile information, preferences, and activity logs.</p>
              <Button 
                onClick={handleDownloadData} 
                disabled={downloading}
                className="flex items-center bg-[#004aad] text-white border border-black hover:bg-[#007bff] hover:text-black"
              >
                <Download className="mr-2 h-4 w-4" />
                {downloading ? 'Requesting...' : 'Download My Data'}
              </Button>
              <p className="text-xs text-gray-500">This process may take up to 24 hours. You'll receive an email when your data is ready.</p>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex justify-end">
          <Button 
            onClick={handleSavePreferences} 
            disabled={saving}
            className="bg-[#004aad] text-white border border-black hover:bg-[#007bff] hover:text-black"
          >
            {saving ? 'Saving...' : 'Save Data & Privacy Preferences'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DataPrivacyPreferences;
