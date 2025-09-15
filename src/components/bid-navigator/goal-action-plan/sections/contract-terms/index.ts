
export { StructuredView } from './StructuredView';
export { TextView } from './TextView';
export { ViewToggleButtons } from './ViewToggleButtons';
export { Section13ContractTerms } from './Section13ContractTerms';

export interface ViewToggleButtonsProps {
  view: 'structured' | 'text';
  setView: (mode: 'structured' | 'text') => void;
}

export interface TextViewProps {
  sectionData: any;
  isLoading: boolean;
}

export interface StructuredViewProps {
  sectionData?: any;
  isLoading?: boolean;
}
