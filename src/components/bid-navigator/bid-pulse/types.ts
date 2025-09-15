
export interface ToneAnalysisReport {
  dominantTone: string;
  formalityLevel: number;
  confidenceLevel: number;
  recommendations: string[];
  keyPhrases: string[];
}

export interface ToneSettings {
  tone: string;
  formality: number[];
  confidence: number[];
  creativity: number[];
}
