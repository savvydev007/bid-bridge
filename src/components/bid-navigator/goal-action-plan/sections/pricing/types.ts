
export interface PricingInfoItem {
  id: number;
  category: string;
  details: string;
  format?: string;
}

export interface StructuredViewProps {
  sectionData?: any;
  isLoading?: boolean;
}

export interface TextViewProps {
  sectionData: any;
  isLoading: boolean;
}

export interface ViewToggleButtonsProps {
  view: 'structured' | 'text';
  setView: (mode: 'structured' | 'text') => void;
}
