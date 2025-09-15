
import { compareTwoStrings } from 'string-similarity';

interface KeywordVariant {
  correct: string;
  variants: string[];
  phonetic?: string[];
}

const keywordDatabase: KeywordVariant[] = [
  {
    correct: 'subcontractor',
    variants: ['subcontrcator', 'subkontractor', 'sub-contractor', 'subcontractr', 'subcontractors'],
    phonetic: ['subkontractor', 'subcuntractor']
  },
  {
    correct: 'compliance',
    variants: ['complience', 'complance', 'complianse'],
    phonetic: ['kompliance']
  },
  {
    correct: 'pricing',
    variants: ['prisng', 'pricng', 'prizing'],
    phonetic: ['praysing']
  },
  {
    correct: 'budget',
    variants: ['budjet', 'buget', 'budgit'],
    phonetic: ['bujit']
  },
  {
    correct: 'personnel',
    variants: ['personel', 'personell', 'personnal'],
    phonetic: ['personel']
  },
  {
    correct: 'deliverables',
    variants: ['deliverbles', 'deliverables', 'delivrables'],
    phonetic: ['deliverables']
  },
  {
    correct: 'winning',
    variants: ['wining', 'winnng', 'winninng'],
    phonetic: ['winning']
  }
];

export class SpellCorrectionService {
  private readonly SIMILARITY_THRESHOLD = 0.65; // Lowered for better typo catching
  private readonly HIGH_SIMILARITY_THRESHOLD = 0.8;

  correctSpelling(message: string): { corrected: string; corrections: string[] } {
    const words = message.toLowerCase().split(/\s+/);
    const corrections: string[] = [];
    let correctedMessage = message;

    words.forEach(word => {
      const cleanWord = word.replace(/[^\w]/g, '');
      if (cleanWord.length < 3) return;

      // Check exact variants first
      for (const keywordData of keywordDatabase) {
        if (keywordData.variants.includes(cleanWord) || keywordData.phonetic?.includes(cleanWord)) {
          correctedMessage = correctedMessage.replace(new RegExp(`\\b${word}\\b`, 'gi'), keywordData.correct);
          corrections.push(`${word} → ${keywordData.correct}`);
          return;
        }
      }

      // Fuzzy matching with improved threshold
      for (const keywordData of keywordDatabase) {
        const similarity = compareTwoStrings(cleanWord, keywordData.correct);
        if (similarity >= this.SIMILARITY_THRESHOLD) {
          correctedMessage = correctedMessage.replace(new RegExp(`\\b${word}\\b`, 'gi'), keywordData.correct);
          corrections.push(`${word} → ${keywordData.correct}`);
          return;
        }
      }
    });

    return { corrected: correctedMessage, corrections };
  }

  extractKeywords(message: string): string[] {
    const { corrected } = this.correctSpelling(message);
    const words = corrected.toLowerCase().split(/\s+/);
    const extractedKeywords: string[] = [];

    for (const keywordData of keywordDatabase) {
      if (words.some(word => {
        const cleanWord = word.replace(/[^\w]/g, '');
        return cleanWord === keywordData.correct || 
               compareTwoStrings(cleanWord, keywordData.correct) >= this.HIGH_SIMILARITY_THRESHOLD;
      })) {
        extractedKeywords.push(keywordData.correct);
      }
    }

    return extractedKeywords;
  }
}

export const spellCorrection = new SpellCorrectionService();
