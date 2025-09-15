
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useBusinessDetails } from './use-business-details';
import { FormValues, formSchema } from '@/types/business-details';

export const useBusinessForm = () => {
  const { businessDetails, saveBusinessDetails } = useBusinessDetails();
  const [saveTimeout, setSaveTimeout] = useState<NodeJS.Timeout | null>(null);
  const [lastSavedValues, setLastSavedValues] = useState<FormValues | null>(null);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  
  // Setup form with default values
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      company_name: '',
      address_line1: '',
      address_line2: '',
      city: '',
      state: '',
      zip_code: '',
      website_url: '',
      business_email: '',
      phone_number: '',
      company_overview: '',
      company_bio: '',
      industry_focus: [],
      other_industry: '',
      business_type: '',
      formation_date: undefined,
      ein: '',
      duns_number: '',
      uei: '',
      naics_codes: [],
      sic_codes: [],
      psc_codes: [],
      sam_gov_status: '',
      cage_code: '',
      contact_person_name: '',
      contact_person_email: '',
      contact_person_phone: '',
      contact_person_linkedin: '',
      full_time_employees: '',
      part_time_employees: '',
      annual_revenue: '',
      annual_revenue_goal: '',
      
      // Default values for brand details - ensure they're empty strings, not null
      company_logo: '',
      slogan_tagline: '',
      mission_statement: '',
      vision_statement: '',
      target_audience: '',
      value_propositions: '',
      company_overview_brand: '',
      core_capabilities: '',
      differentiators: '',
      products_offered: '',
      core_values: '',
      usp: '',
      social_linkedin: '',
      social_twitter: '',
      social_facebook: '',
      social_instagram: '',
      past_performance: '',
      
      // Email signature defaults
      email_signature_name: '',
      email_signature_title: '',
      email_signature_company: '',
      email_signature_phone: '',
      email_signature_email: '',
    },
  });
  
  // Update form with data when it's loaded
  useEffect(() => {
    if (businessDetails) {
      // Handle formation_date special case
      const formationDate = businessDetails.formation_date ? 
        new Date(businessDetails.formation_date) : undefined;
        
      // Ensure all fields are properly mapped and employee fields are strings
      // Convert null values to empty strings to prevent validation errors
      const formData = {
        ...businessDetails,
        formation_date: formationDate,
        full_time_employees: businessDetails.full_time_employees?.toString() || '',
        part_time_employees: businessDetails.part_time_employees?.toString() || '',
        // Ensure arrays are properly handled
        industry_focus: businessDetails.industry_focus || [],
        naics_codes: businessDetails.naics_codes || [],
        sic_codes: businessDetails.sic_codes || [],
        psc_codes: businessDetails.psc_codes || [],
        // Convert null social media fields to empty strings
        social_linkedin: businessDetails.social_linkedin || '',
        social_twitter: businessDetails.social_twitter || '',
        social_facebook: businessDetails.social_facebook || '',
        social_instagram: businessDetails.social_instagram || '',
        past_performance: businessDetails.past_performance || '',
        // Convert other potentially null brand fields to empty strings
        slogan_tagline: businessDetails.slogan_tagline || '',
        mission_statement: businessDetails.mission_statement || '',
        vision_statement: businessDetails.vision_statement || '',
        target_audience: businessDetails.target_audience || '',
        value_propositions: businessDetails.value_propositions || '',
        company_overview_brand: businessDetails.company_overview_brand || '',
        core_capabilities: businessDetails.core_capabilities || '',
        differentiators: businessDetails.differentiators || '',
        products_offered: businessDetails.products_offered || '',
        core_values: businessDetails.core_values || '',
        usp: businessDetails.usp || '',
        company_logo: businessDetails.company_logo || '',
        // Email signature fields
        email_signature_name: (businessDetails as any).email_signature_name || '',
        email_signature_title: (businessDetails as any).email_signature_title || '',
        email_signature_company: (businessDetails as any).email_signature_company || '',
        email_signature_phone: (businessDetails as any).email_signature_phone || '',
        email_signature_email: (businessDetails as any).email_signature_email || '',
      };
        
      form.reset(formData);
    }
  }, [businessDetails, form]);
  
  // Auto-save form data with debouncing and improved feedback
  const handleFormChange = (values: any) => {
    // console.log('Form changed:', values);
    
    // Ensure employee fields are strings before saving
    const sanitizedValues = {
      ...values,
      full_time_employees: values.full_time_employees?.toString() || '',
      part_time_employees: values.part_time_employees?.toString() || '',
    };
    
    setLastSavedValues(sanitizedValues);
    
    // Clear previous timeout
    if (saveTimeout) {
      clearTimeout(saveTimeout);
    }
    
    // Set auto-saving state
    setIsAutoSaving(true);
    
    // Set new timeout for auto-save with improved feedback
    const timeout = setTimeout(async () => {
      try {
        await saveBusinessDetails.mutateAsync(sanitizedValues);
        // Show subtle auto-save confirmation
        toast.success("Auto-saved", {
          description: 'Your changes have been saved automatically',
          duration: 2000,
        });
      } catch (error) {
        console.error('Auto-save failed:', error);
        toast.error("Auto-save failed", {
          description: 'Please save manually to ensure your changes are preserved',
          duration: 3000,
        });
      } finally {
        setIsAutoSaving(false);
      }
    }, 2000); // 2 seconds debounce
    
    setSaveTimeout(timeout);
  };
  
  // Listen for autosave event (triggered before session timeout)
  useEffect(() => {
    const handleAutoSave = () => {
      if (lastSavedValues) {
        // Clear any pending timeout
        if (saveTimeout) {
          clearTimeout(saveTimeout);
        }
        
        // Save immediately
        saveBusinessDetails.mutate(lastSavedValues);
        // console.log('Auto-saving before session timeout:', lastSavedValues);
      }
    };
    
    window.addEventListener('autosave', handleAutoSave);
    
    return () => {
      window.removeEventListener('autosave', handleAutoSave);
    };
  }, [lastSavedValues, saveTimeout, saveBusinessDetails]);
  
  // Manual save handler
  const onSubmit = (values: FormValues) => {
    // console.log('Manual save triggered:', values);
    
    // Ensure employee fields are strings
    const sanitizedValues = {
      ...values,
      full_time_employees: values.full_time_employees?.toString() || '',
      part_time_employees: values.part_time_employees?.toString() || '',
    };
    
    setLastSavedValues(sanitizedValues);
    return saveBusinessDetails.mutateAsync(sanitizedValues);
  };
  
  // Years in business calculation
  const calculateYearsInBusiness = (date?: Date) => {
    if (!date) return 'N/A';
    const today = new Date();
    const formationYear = date.getFullYear();
    const currentYear = today.getFullYear();
    return currentYear - formationYear;
  };

  return {
    form,
    handleFormChange,
    onSubmit,
    calculateYearsInBusiness,
    isSaving: saveBusinessDetails.isPending || isAutoSaving,
    isAutoSaving
  };
};
