import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import BusinessDetailsForm from '@/components/business-details/BusinessDetailsForm';
import LoadingContent from '@/components/ui/loading-content';
import { useReferenceData } from '@/hooks/use-reference-data';
import { useBusinessForm } from '@/hooks/use-business-form';
import { generateBusinessDetailsPDF } from '@/components/business/utils/businessDetailsPdfGenerator';
import { toast } from 'sonner';
import { FileDown, Save } from 'lucide-react';
const BusinessDetailsPage = () => {
  // Use our business form hook which handles loading and saving data
  const {
    form,
    onSubmit,
    handleFormChange,
    isSaving
  } = useBusinessForm();

  // Get the mock reference data
  const {
    industries,
    businessTypes
  } = useReferenceData();

  // These are correctly typed as mock data
  const industryOptions = industries;
  const businessTypeOptions = businessTypes;

  // Handle form submission with success toast
  const handleSubmit = async (data: any) => {
    try {
      await onSubmit(data);
      toast.success("Saved!", {
        description: "Your business center details have been successfully saved.",
        duration: 3000
      });
    } catch (error) {
      console.error("Error saving business center details:", error);
      toast.error("Failed to save business center details", {
        description: "Please try again or contact support if the issue persists.",
        duration: 4000
      });
    }
  };

  // Handle PDF generation
  const handleGeneratePDF = () => {
    try {
      const formData = form.getValues();
      const pdf = generateBusinessDetailsPDF(formData);
      const companyName = formData.company_name || 'Business';
      const filename = `${companyName.replace(/[^a-zA-Z0-9]/g, '_')}_Business_Center.pdf`;
      pdf.save(filename);
      toast.success("PDF generated successfully");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF");
    }
  };

  // Subscribe to form changes for auto-save
  React.useEffect(() => {
    const subscription = form.watch(value => {
      handleFormChange(value);
    });
    return () => subscription.unsubscribe();
  }, [form, handleFormChange]);
  return <DashboardLayout>
      <div className="container mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-[#004aad]">Business Center</h1>
          <Button onClick={handleGeneratePDF} variant="outline" className="border-[#004aad] text-[#004aad] hover:bg-[#004aad]/10">
            <FileDown className="mr-2 h-4 w-4" />
            Print to PDF
          </Button>
        </div>
        
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-gray-700 text-sm">
            <span className="font-medium">💾 Auto-save enabled:</span> Your changes are automatically saved as you type. 
            Use the "Save Business Center" button below to manually save and get confirmation.
          </p>
        </div>
        
        <p className="mb-8 text-lg text-zinc-950">Complete your business detail sections in full so you can easily reference them when adding to the ProBrief Builder, saving you time! For best results, copy and paste from a Word document.</p>
        
        <Card className="shadow-md border-gray-200">
          <CardContent className="p-6">
            {form.formState.isLoading ? <LoadingContent /> : <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)}>
                  <BusinessDetailsForm form={form} industryOptions={industryOptions} businessTypeOptions={businessTypeOptions} />
                  
                  <div className="mt-8 flex justify-end">
                    <Button type="submit" className="bg-[#007bff] hover:bg-[#ffd700] hover:text-black text-white transition-colors duration-200" disabled={isSaving}>
                      <Save className="mr-2 h-4 w-4" />
                      {isSaving ? 'Saving...' : 'Save Business Center'}
                    </Button>
                  </div>
                </form>
              </Form>}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>;
};
export default BusinessDetailsPage;