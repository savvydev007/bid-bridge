
export interface ViewToggleButtonsProps {
  viewMode: 'structured' | 'text';
  setViewMode: (mode: 'structured' | 'text') => void;
}

export interface TextViewProps {
  bidEligibility: Array<any>;
}

export interface StructuredViewProps {
  bidEligibility: Array<any>;
}

// Adding the missing types for our components
export interface CategoryCardProps {
  requirements: Array<any>;
}

export interface AdditionalRequirementsAccordionProps {
  requirements: Array<any>;
  businessTypeIds: string[];
  experienceIds: string[];
  financialIds: string[];
  certificationIds: string[];
}
