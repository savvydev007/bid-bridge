
export interface ScoreCategory {
  name: string;
  score: number;
  maxScore: number;
  issues: string[];
}

export interface BidGuardianScore {
  overallScore: number;
  maxScore: number;
  categories: ScoreCategory[];
  recommendations: string[];
}
