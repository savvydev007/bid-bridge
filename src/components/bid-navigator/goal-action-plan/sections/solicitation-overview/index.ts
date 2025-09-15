
export { Section2SolicitationOverview } from './Section2SolicitationOverview';
export { StructuredView } from './StructuredView';
export { TextView } from './TextView';
export { ViewToggleButtons } from './ViewToggleButtons';

export interface ViewToggleButtonsProps {
  view: 'structured' | 'text';
  setView: (mode: 'structured' | 'text') => void;
}

export interface TextViewProps {
  overview: {
    introduction: string | null;
    description: string | null;
    timeline: string | null;
    location: string | null;
    tocData?: any[];
  };
  isLoading?: boolean;
}

export interface StructuredViewProps {
  overview: {
    introduction: string | null;
    description: string | null;
    timeline: string | null;
    location: string | null;
    tocData?: any[];
  };
  isLoading?: boolean;
}
