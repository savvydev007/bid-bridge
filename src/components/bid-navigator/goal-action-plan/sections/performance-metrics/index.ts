
export { StructuredView } from './StructuredView';
export { TextView } from './TextView';
export { ViewToggleButtons } from './ViewToggleButtons';
export { Section14PerformanceMetrics } from './Section14PerformanceMetrics';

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
