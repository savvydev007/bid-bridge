import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/hooks/auth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { FormValues } from '@/types/business-details';

export const useBusinessDetails = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch business details - with attempt to get from database first
  const { data: businessDetails, isLoading: businessDetailsLoading } = useQuery({
    queryKey: ['businessDetails', user?.id],
    queryFn: async () => {
      // If user is authenticated, try to fetch from the database
      if (user?.id) {
        const { data, error } = await supabase
          .from('business_details')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();

        if (error) {
          console.error('Error fetching business center details:', error);
          throw error;
        }

        // If data exists, return it
        if (data) {
          return data;
        }
      }

      // Return default data when not authenticated or no data found
      return {
        id: undefined,
        company_name: '',
        business_type: '',
        formation_date: null,
        company_logo: '',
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
        // Email signature fields with default empty values
        email_signature_name: '',
        email_signature_title: '',
        email_signature_company: '',
        email_signature_phone: '',
        email_signature_email: '',
      } as {
        id?: string;
        company_name: string;
        business_type: string;
        formation_date: string | null;
        company_logo: string;
        address_line1: string;
        address_line2: string;
        city: string;
        state: string;
        zip_code: string;
        website_url: string;
        business_email: string;
        phone_number: string;
        company_overview: string;
        company_bio: string;
        industry_focus: string[];
        other_industry: string;
        ein: string;
        duns_number: string;
        uei: string;
        naics_codes: string[];
        sic_codes: string[];
        psc_codes: string[];
        sam_gov_status: string;
        cage_code: string;
        contact_person_name: string;
        contact_person_email: string;
        contact_person_phone: string;
        contact_person_linkedin: string;
        full_time_employees: string;
        part_time_employees: string;
        annual_revenue: string;
        annual_revenue_goal: string;
        slogan_tagline: string;
        mission_statement: string;
        vision_statement: string;
        target_audience: string;
        value_propositions: string;
        company_overview_brand: string;
        core_capabilities: string;
        differentiators: string;
        products_offered: string;
        core_values: string;
        usp: string;
        social_linkedin: string;
        social_twitter: string;
        social_facebook: string;
        social_instagram: string;
        past_performance: string;
        email_signature_name: string;
        email_signature_title: string;
        email_signature_company: string;
        email_signature_phone: string;
        email_signature_email: string;
      };
    },
    enabled: !!user,
  });

  // Save business details mutation - now with proper implementation
  const saveBusinessDetails = useMutation({
    mutationFn: async (values: FormValues) => {
      // Guard against no user
      if (!user?.id) {
        throw new Error('User not authenticated');
      }

      // Convert form values to database format
      const formattedValues = {
        ...values,
        user_id: user.id,
        company_name: values.company_name || '',
        formation_date: values.formation_date ? values.formation_date.toISOString() : null,
        // Ensure employee fields are strings
        full_time_employees: values.full_time_employees?.toString() || '',
        part_time_employees: values.part_time_employees?.toString() || '',
        // Ensure arrays are properly formatted
        industry_focus: values.industry_focus || [],
        naics_codes: values.naics_codes || [],
        sic_codes: values.sic_codes || [],
        psc_codes: values.psc_codes || [],
      } as {
        id?: string;
        user_id: string;
        company_name: string;
        formation_date: string | null;
        full_time_employees: string;
        part_time_employees: string;
        industry_focus: string[];
        naics_codes: string[];
        sic_codes: string[];
        psc_codes: string[];
        [key: string]: any;
      };

      // console.log('Saving business center details:', formattedValues);

      // Check if we need to update or insert based on whether businessDetails has a valid id
      const hasExistingRecord = businessDetails && businessDetails.id && businessDetails.id !== null;

      if (hasExistingRecord) {
        // Update existing record - include id
        const { data, error } = await supabase
          .from('business_details')
          .update(formattedValues)
          .eq('id', businessDetails.id)
          .select('id')
          .single();

        if (error) {
          console.error('Error updating business center details:', error);
          throw error;
        }
        return data.id;
      } else {
        // Insert new record - exclude id to let database generate it
        const { id, ...insertValues } = formattedValues;
        const { data, error } = await supabase
          .from('business_details')
          .insert(insertValues)
          .select('id')
          .single();

        if (error) {
          console.error('Error inserting business center details:', error);
          throw error;
        }
        return data.id;
      }
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Business center details saved successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['businessDetails', user?.id] });
    },
    onError: (error: any) => {
      console.error('Error saving business center details:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to save business center details. Please try again.",
        variant: "destructive",
      });
    },
  });

  return {
    businessDetails,
    businessDetailsLoading,
    saveBusinessDetails
  };
};
