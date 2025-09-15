
import { KnowledgeBankDocument } from '@/contexts/bid-navigator/types';

export interface SectionProps {
  sectionData: any;
  isLoading: boolean;
  canEdit?: boolean;
  onRefreshSection?: (sectionType?: string) => Promise<void>;
  sectionType?: string;
  onPopulateSection?: () => Promise<void>;
}

export interface SmartSectionProps {
  data: Record<string, any>;
  mainDocument: KnowledgeBankDocument | null;
  onRefreshCategory?: (category: string, keywords?: string[]) => Promise<boolean>;
  sectionData: any;
  isLoading: boolean;
  canEdit?: boolean;
  onPopulateSection?: () => Promise<void>;
}
