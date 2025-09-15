import React from 'react';
import { FormDataFields } from '@/hooks/smart-match/analysis/validation';
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Spinner } from '@/components/ui/spinner';
import { Check } from 'lucide-react';

interface ProfileStepProps {
  profile: SmartMatchProfile | null;
  formData: FormDataFields;
  isLoading?: boolean;
  isSaving?: boolean;
  onSave: (data: Partial<FormDataFields>) => Promise<boolean>;
  onChange?: (updatedFields: Partial<FormDataFields>) => void;
  hideSubmitButton?: boolean;
  buttonClassName?: string;
}

const ProfileStep: React.FC<ProfileStepProps> = ({
  profile,
  formData,
  isLoading = false,
  isSaving = false,
  onSave,
  onChange,
  hideSubmitButton = true,
  buttonClassName = ""
}) => {
  const handleChange = (field: keyof FormDataFields, value: any) => {
    if (onChange) {
      onChange({
        [field]: value
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="mb-6">
      <h3 className="font-semibold mb-3 text-[#004aad]">Company Information</h3>
      <Card>
        <CardContent className="pt-6 space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Spinner size="lg" className="text-primary" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Company Description */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="companyDescription" className="text-[#004aad] font-medium">Company Description</Label>
                  <Textarea 
                    id="companyDescription" 
                    placeholder="Describe your company, its mission, and background..." 
                    className="mt-1 resize-none h-24 border border-gray-200" 
                    value={formData.companyDescription || ''} 
                    onChange={e => handleChange('companyDescription', e.target.value)} 
                  />
                </div>
              </div>

              {/* Services Offered */}
              <div>
                <Label htmlFor="servicesOffered" className="text-[#004aad] font-medium">Services Offered</Label>
                <Textarea 
                  id="servicesOffered" 
                  placeholder="List the primary services your company provides..." 
                  className="mt-1 resize-none h-24 border border-gray-200" 
                  value={formData.servicesOffered || ''} 
                  onChange={e => handleChange('servicesOffered', e.target.value)} 
                />
              </div>

              {/* Work Type */}
              <div>
                <Label htmlFor="workType" className="text-[#004aad] font-medium">Work Type</Label>
                <Input 
                  id="workType" 
                  type="text" 
                  placeholder="e.g., Software Development, Construction, Consulting" 
                  className="mt-1 border border-gray-200" 
                  value={formData.workType || ''} 
                  onChange={e => handleChange('workType', e.target.value)} 
                />
              </div>

              {/* Preferred Locations - Kept for data structure but not used in match scoring */}
              <div>
                <Label htmlFor="preferredLocations" className="text-[#004aad] font-medium">Preferred Work Locations</Label>
                <Input 
                  id="preferredLocations" 
                  type="text" 
                  placeholder="e.g., Washington DC, Virginia, Maryland, Remote" 
                  className="mt-1 border border-gray-200" 
                  value={Array.isArray(formData.preferredLocations) ? formData.preferredLocations.join(', ') : formData.preferredLocations || ''} 
                  onChange={e => {
                    const value = e.target.value;
                    const locations = value.split(',').map(loc => loc.trim()).filter(loc => loc.length > 0);
                    handleChange('preferredLocations', locations);
                  }} 
                />
                <p className="text-xs text-gray-500 mt-1">
                  Comma-separated list of locations where you can work (informational only)
                </p>
              </div>

              {/* Company Certifications */}
              <div>
                <Label htmlFor="certifications" className="text-[#004aad] font-medium">Company Certifications</Label>
                <Input 
                  id="certifications" 
                  type="text" 
                  placeholder="e.g., 8(a), WOSB, SDVOSB, HUBZone" 
                  className="mt-1 border border-gray-200" 
                  value={Array.isArray(formData.certifications) ? formData.certifications.join(', ') : formData.certifications || ''} 
                  onChange={e => {
                    const value = e.target.value;
                    const certs = value.split(',').map(cert => cert.trim()).filter(cert => cert.length > 0);
                    handleChange('certifications', certs);
                  }} 
                />
                <p className="text-xs text-gray-500 mt-1">
                  Comma-separated list of your certifications
                </p>
              </div>

              {!hideSubmitButton && (
                <div className="mt-4 flex justify-center">
                  <Button 
                    type="submit" 
                    disabled={isSaving} 
                    className={`mt-2 bg-[#004aad] hover:bg-[#007bff] text-white ${buttonClassName}`}
                  >
                    {isSaving ? (
                      <>
                        <Spinner size="sm" className="mr-2" /> 
                        Saving...
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 mr-2" /> 
                        Save Company Information
                      </>
                    )}
                  </Button>
                </div>
              )}
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ProfileStep;
