
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Bell, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CommunicationPreferencesProps {
  user?: {
    name?: string;
    email?: string;
  };
}

const CommunicationPreferences: React.FC<CommunicationPreferencesProps> = ({
  user
}) => {
  const { toast } = useToast();
  const [productUpdates, setProductUpdates] = useState(true);
  const [updateEmail, setUpdateEmail] = useState(user?.email || '');
  const [saving, setSaving] = useState(false);

  const handleSavePreferences = async () => {
    setSaving(true);
    try {
      // Simulate saving to backend - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Communication Preferences Saved",
        description: "Your communication preferences have been updated successfully."
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save communication preferences. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Communication Preferences</h2>
      
      <div className="space-y-6">
        {/* Product Updates & Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="mr-2 h-5 w-5" />
              Product Updates & Tips
            </CardTitle>
            <CardDescription className="text-left">
              Receive information about new features and helpful tips
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-left">Receive Product Updates & Tips</h4>
                  <p className="text-sm text-muted-foreground">Stay informed about new features, tips, and best practices</p>
                </div>
                <Switch checked={productUpdates} onCheckedChange={setProductUpdates} />
              </div>
              
              {productUpdates && (
                <div className="pt-2">
                  <Label htmlFor="update-email" className="flex items-center gap-2 mb-2">
                    <Mail className="h-4 w-4" />
                    Email for Updates
                  </Label>
                  <Input 
                    id="update-email" 
                    type="email" 
                    placeholder="Enter your email address" 
                    value={updateEmail} 
                    onChange={(e) => setUpdateEmail(e.target.value)} 
                    className="max-w-md" 
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Updates will be sent to this email address
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        
        <div className="flex justify-end">
          <Button 
            onClick={handleSavePreferences} 
            disabled={saving}
            className="bg-[#004aad] hover:bg-[#007bff] hover:text-black text-white border border-black"
          >
            {saving ? 'Saving...' : 'Save Communication Preferences'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CommunicationPreferences;
