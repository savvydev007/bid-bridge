
import { User } from "@supabase/supabase-js";

export interface Certification {
  id?: string;
  name: string;
  type?: string;
  certification_id?: string;
  issue_date?: string;
  expiration_date?: string;
  file_url?: string;
  team_member_id?: string;
  created_at?: string;
}

export interface UseCertificationsState {
  certName: string;
  certType: string;
  certificationId: string;
  issueDate: Date | undefined;
  expirationDate: Date | undefined;
  editingCertId: string | null;
  editingName: string;
}

export type CertificationFormData = Omit<Certification, 'id' | 'created_at'>;
