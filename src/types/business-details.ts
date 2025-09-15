
import * as z from 'zod';
import { Json } from '@/integrations/supabase/types';

// Define schema for form validation
export const formSchema = z.object({
  company_name: z.string().min(1, { message: 'Company name is required' }),
  address_line1: z.string().optional(),
  address_line2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zip_code: z.string().optional(),
  website_url: z.string()
    .url({ message: 'Must be a valid URL' })
    .or(z.literal(''))
    .optional(),
  business_email: z.string()
    .email({ message: 'Must be a valid email address' })
    .or(z.literal(''))
    .optional(),
  phone_number: z.string().optional(),
  company_overview: z.string().optional(),
  company_bio: z.string().optional(),
  industry_focus: z.array(z.string()).optional(),
  other_industry: z.string().optional(),
  business_type: z.string().optional(),
  formation_date: z.date().optional(),
  ein: z.string().optional(),
  duns_number: z.string().optional(),
  uei: z.string().optional(),
  naics_codes: z.array(z.string()).optional(),
  sic_codes: z.array(z.string()).optional(),
  psc_codes: z.array(z.string()).optional(),
  sam_gov_status: z.string().optional(),
  cage_code: z.string().optional(),
  contact_person_name: z.string().optional(),
  contact_person_email: z.string()
    .email({ message: 'Must be a valid email address' })
    .or(z.literal(''))
    .optional(),
  contact_person_phone: z.string().optional(),
  contact_person_linkedin: z.string()
    .url({ message: 'Must be a valid URL' })
    .or(z.literal(''))
    .optional(),
  full_time_employees: z.string().optional(),
  part_time_employees: z.string().optional(),
  annual_revenue: z.string().optional(),
  annual_revenue_goal: z.string().optional(),
  
  // Brand Details fields - fix null handling
  slogan_tagline: z.string().optional(),
  mission_statement: z.string().optional(),
  vision_statement: z.string().optional(),
  target_audience: z.string().optional(),
  value_propositions: z.string().optional(),
  company_overview_brand: z.string().optional(),
  core_capabilities: z.string().optional(),
  differentiators: z.string().optional(),
  products_offered: z.string().optional(),
  core_values: z.string().optional(),
  usp: z.string().optional(),
  social_linkedin: z.string().nullable().optional().transform(val => val || ''),
  social_twitter: z.string().nullable().optional().transform(val => val || ''),
  social_facebook: z.string().nullable().optional().transform(val => val || ''),
  social_instagram: z.string().nullable().optional().transform(val => val || ''),
  past_performance: z.string().nullable().optional().transform(val => val || ''),
  
  // Email Signature fields
  email_signature_name: z.string().optional(),
  email_signature_title: z.string().optional(),
  email_signature_company: z.string().optional(),
  email_signature_phone: z.string().optional(),
  email_signature_email: z.string().optional(),
  
  // Image fields
  company_logo: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;

export interface BusinessDetails extends Omit<FormValues, 'formation_date'> {
  id?: string; // ✅ this makes 'id' optional and TypeScript-compliant
  user_id?: string;
  formation_date?: string | null;
  created_at?: string;
  updated_at?: string;
  certifications?: Json;
  insurance_details?: Json;
  business_licenses?: Json;
  company_logo?: string;
  // Email signature fields
  email_signature_name?: string;
  email_signature_title?: string;
  email_signature_company?: string;
  email_signature_phone?: string;
  email_signature_email?: string;
}
