
import { z } from 'zod';

export const personalInfoSchema = z.object({
  fullName: z.string().min(1, 'Full name is required').max(100, 'Full name too long'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  companyName: z.string().optional(),
  displayNamePreference: z.enum(['full_name', 'company_name']).default('full_name'),
  role: z.enum(['admin']), // Only admin role allowed
  timezone: z.string().min(1, 'Timezone is required'),
});

export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;

export interface PersonalInfoProps {
  user: { id: string; name?: string; email?: string, role?: string } | null; // Fixed: made id required
}

export interface UserProfile {
  id?: string;
  user_id: string;
  full_name: string | null;
  phone: string | null;
  company_name: string | null;
  display_name_preference: 'full_name' | 'company_name';
  timezone: string;
  created_at?: string;
  updated_at?: string;
}

export interface UserRole {
  id?: string;
  user_id: string;
  role: 'admin';
  created_at?: string;
}
