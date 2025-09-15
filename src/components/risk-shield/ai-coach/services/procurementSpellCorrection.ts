
export class ProcurementSpellCorrection {
  private static procurementTerms = {
    // Federal procurement terms
    'far': 'FAR',
    'dfars': 'DFARS',
    'gsa': 'GSA',
    'sam.gov': 'SAM.gov',
    'cage': 'CAGE',
    'naics': 'NAICS',
    'psc': 'PSC',
    'rfp': 'RFP',
    'rfq': 'RFQ',
    'rfi': 'RFI',
    'ido': 'IDIQ',
    'idiq': 'IDIQ',
    'sbir': 'SBIR',
    'sttr': 'STTR',
    
    // Common misspellings
    'subcontractor': 'subcontractor',
    'procurement': 'procurement',
    'solicitation': 'solicitation',
    'compliance': 'compliance',
    'evaluation': 'evaluation',
    'prposal': 'proposal',
    'competitve': 'competitive',
    'submision': 'submission',
    
    // Business certifications
    'hubzone': 'HUBZone',
    'wosb': 'WOSB',
    'edwosb': 'EDWOSB',
    'sdvosb': 'SDVOSB',
    'vosb': 'VOSB',
    '8a': '8(a)',
    'sba': 'SBA'
  };

  static correctSpelling(text: string): { corrected: string; corrections: string[] } {
    let corrected = text;
    const corrections: string[] = [];

    // Apply procurement-specific corrections
    Object.entries(this.procurementTerms).forEach(([incorrect, correct]) => {
      const regex = new RegExp(`\\b${incorrect}\\b`, 'gi');
      if (regex.test(corrected)) {
        corrected = corrected.replace(regex, correct);
        corrections.push(`${incorrect} → ${correct}`);
      }
    });

    return { corrected, corrections };
  }

  static extractKeywords(text: string): string[] {
    const procurementKeywords = [
      'federal', 'state', 'local', 'sbir', 'sttr', 'grant',
      'rfp', 'rfq', 'rfi', 'solicitation', 'procurement',
      'bid', 'proposal', 'contract', 'award', 'compliance',
      'far', 'dfars', 'gsa', 'sam.gov', 'cage', 'naics',
      'pricing', 'cost', 'budget', 'subcontractor', 'team',
      'deadline', 'urgent', 'strategy', 'win', 'evaluation',
      'past performance', 'capability', 'small business',
      'set-aside', 'hubzone', 'wosb', 'sdvosb', '8a'
    ];

    const lowerText = text.toLowerCase();
    return procurementKeywords.filter(keyword => 
      lowerText.includes(keyword.toLowerCase())
    );
  }
}

export const procurementSpellCorrection = new ProcurementSpellCorrection();
