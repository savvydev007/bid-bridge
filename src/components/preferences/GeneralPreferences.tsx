
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Moon, Sun, Loader2 } from 'lucide-react';
import { useThemePreferences } from '@/hooks/use-theme-preferences';

interface GeneralPreferencesProps {
  user?: {
    name?: string;
    email?: string;
  };
}

const GeneralPreferences: React.FC<GeneralPreferencesProps> = ({
  user
}) => {
  const { toast } = useToast();
  const { theme, isLoading, isSaving, updateTheme, saveThemePreference } = useThemePreferences();

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    updateTheme(newTheme);
  };

  const handleSavePreferences = async () => {
    const success = await saveThemePreference(theme);
    if (success) {
      toast({
        title: "Preferences Saved",
        description: "Your theme preference has been updated successfully."
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-6 w-6 animate-spin" />
        <span className="ml-2">Loading preferences...</span>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">General Preferences</h2>
      
      <div className="space-y-6">
        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              {theme === 'light' ? <Sun className="mr-2 h-5 w-5" /> : <Moon className="mr-2 h-5 w-5" />}
              Theme Selection
            </CardTitle>
            <CardDescription>
              Choose your preferred visual theme
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div 
                  className={`border rounded-md p-4 cursor-pointer transition-colors ${
                    theme === 'light' 
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`} 
                  onClick={() => handleThemeChange('light')}
                >
                  <div className="flex items-center">
                    <Sun className="h-5 w-5 mr-2" />
                    <p className="font-medium">Light Mode</p>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Clean and bright interface</p>
                </div>
                
                <div 
                  className={`border rounded-md p-4 cursor-pointer transition-colors ${
                    theme === 'dark' 
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`} 
                  onClick={() => handleThemeChange('dark')}
                >
                  <div className="flex items-center">
                    <Moon className="h-5 w-5 mr-2" />
                    <p className="font-medium">Dark Mode</p>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Easy on the eyes</p>
                </div>
                
                <div 
                  className={`border rounded-md p-4 cursor-pointer transition-colors ${
                    theme === 'system' 
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`} 
                  onClick={() => handleThemeChange('system')}
                >
                  <div className="flex items-center">
                    <Sun className="h-5 w-5 mr-2" />
                    <Moon className="h-5 w-5 mr-2" />
                    <p className="font-medium">System Default</p>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Follows your OS setting</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button 
            onClick={handleSavePreferences} 
            disabled={isSaving}
            className="bg-bidbridgeBlue hover:bg-bidbridgeHighlight text-white border border-black"
          >
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Preferences'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GeneralPreferences;
