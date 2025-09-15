
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Enhanced Procurement Knowledge Base with specific pricing mistakes
const procurementKnowledgeBase = {
  pricing: {
    commonMistakes: [
      'Pricing significantly below market rates (30%+ under)',
      'Missing escalation clauses for multi-year contracts',
      'Not accounting for compliance costs (security clearances, certifications)',
      'Improper overhead calculations or using wrong rates',
      'Failing to include all required labor categories',
      'Not factoring in performance bond costs',
      'Missing subcontractor management costs',
      'Inadequate profit margins that suggest unrealistic pricing',
      'Not including travel costs when required',
      'Forgetting about potential contract modifications'
    ],
    strategies: [
      'Research comparable awarded contracts for pricing benchmarks',
      'Build detailed cost models with justifiable rates',
      'Include 5-10% contingency for unforeseen costs',
      'Factor in all compliance requirements from the solicitation',
      'Use current market rates for labor categories'
    ]
  },
  federal: {
    regulations: ['FAR Part 15 - Contracting by Negotiation', 'DFARS - Defense Federal Acquisition Regulation', 'GSA Schedules', 'SEWP Contracts'],
    processes: ['Two-step sealed bidding', 'Competitive proposals', 'Sole source justification', 'Set-aside competitions'],
    requirements: ['SAM.gov registration', 'CAGE code', 'System for Award Management', 'Past performance documentation']
  },
  stateLocal: {
    processes: ['Public bidding requirements', 'Prevailing wage compliance', 'Local preference programs', 'Emergency procurement'],
    requirements: ['State business registration', 'Local business certification', 'Bonding requirements', 'Insurance certificates']
  },
  sbir: {
    phases: ['Phase I - Feasibility ($275K)', 'Phase II - Development ($1.75M)', 'Phase III - Commercialization'],
    requirements: ['Small business qualification', 'Research objectives', 'Commercialization plan', 'Principal investigator']
  },
  compliance: {
    far: ['52.219-9 Small Business Subcontracting Plan', '52.222-26 Equal Opportunity', '52.225-13 Buy American'],
    dfars: ['252.225-7012 Preference for Certain Domestic Commodities', '252.204-7012 Safeguarding Covered Defense Information']
  }
};

// Enhanced Query Classification System
class QueryClassifier {
  static classifyProcurementType(query: string): string {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('sbir') || lowerQuery.includes('sttr') || lowerQuery.includes('research')) return 'sbir';
    if (lowerQuery.includes('federal') || lowerQuery.includes('gsa') || lowerQuery.includes('far') || lowerQuery.includes('dfars')) return 'federal';
    if (lowerQuery.includes('state') || lowerQuery.includes('local') || lowerQuery.includes('municipal')) return 'stateLocal';
    return 'general';
  }

  static detectUrgency(query: string): string {
    const urgentTerms = ['urgent', 'asap', 'deadline', 'due today', 'emergency', 'immediate'];
    const lowerQuery = query.toLowerCase();
    return urgentTerms.some(term => lowerQuery.includes(term)) ? 'high' : 'normal';
  }

  static classifyQueryType(query: string): string {
    const lowerQuery = query.toLowerCase();
    
    // More specific pricing detection
    if (lowerQuery.includes('pricing mistake') || lowerQuery.includes('price mistake') || 
        lowerQuery.includes('pricing error') || lowerQuery.includes('bid disqualif') ||
        lowerQuery.includes('pricing fail') || lowerQuery.includes('cost mistake')) return 'pricing_mistakes';
    
    if (lowerQuery.includes('price') || lowerQuery.includes('cost') || lowerQuery.includes('budget') || 
        lowerQuery.includes('pricing strateg')) return 'pricing';
    if (lowerQuery.includes('how to') || lowerQuery.includes('steps') || lowerQuery.includes('process')) return 'procedural';
    if (lowerQuery.includes('complian') || lowerQuery.includes('regulation') || lowerQuery.includes('requirement')) return 'compliance';
    if (lowerQuery.includes('strateg') || lowerQuery.includes('win') || lowerQuery.includes('competit')) return 'strategy';
    return 'general';
  }
}

// Enhanced RAG System for Context Retrieval
class RAGSystem {
  static retrieveContext(procurementType: string, queryType: string, urgency: string): string {
    let context = '';
    
    // Add specific pricing context for pricing queries
    if (queryType === 'pricing_mistakes' || queryType === 'pricing') {
      context += `PRICING EXPERTISE: Common pricing mistakes that disqualify bids: ${procurementKnowledgeBase.pricing.commonMistakes.join(', ')}. `;
      context += `Pricing strategies: ${procurementKnowledgeBase.pricing.strategies.join(', ')}. `;
    }
    
    // Add relevant procurement knowledge
    if (procurementType === 'federal') {
      context += `Federal Procurement Context: ${procurementKnowledgeBase.federal.regulations.join(', ')}. `;
      context += `Key Requirements: ${procurementKnowledgeBase.federal.requirements.join(', ')}. `;
    } else if (procurementType === 'sbir') {
      context += `SBIR Context: ${procurementKnowledgeBase.sbir.phases.join(', ')}. `;
      context += `Requirements: ${procurementKnowledgeBase.sbir.requirements.join(', ')}. `;
    } else if (procurementType === 'stateLocal') {
      context += `State/Local Context: ${procurementKnowledgeBase.stateLocal.processes.join(', ')}. `;
    }

    // Add compliance context for compliance queries
    if (queryType === 'compliance') {
      context += `Compliance Requirements: ${procurementKnowledgeBase.compliance.far.join(', ')}. `;
    }

    return context;
  }
}

// Enhanced System Prompt Generator
class PromptGenerator {
  static generateSystemPrompt(procurementType: string, queryType: string, urgency: string, context: string): string {
    let basePrompt = `You are a friendly, experienced procurement advisor who helps businesses win government contracts. Your responses should be conversational, practical, and easy to understand.

CRITICAL INSTRUCTION: ALWAYS directly answer the specific question being asked. Do not give generic responses.

CONVERSATION STYLE:
- Write like you're having a natural conversation, not giving a formal presentation
- Use "you" and "your" to make it personal
- Break up long explanations with short paragraphs and simple language
- Start with the most important point, then add supporting details
- Use examples when they help clarify complex concepts
- Keep jargon to a minimum - when you must use technical terms, briefly explain them

RESPONSE STRUCTURE:
- Lead with the key answer or action they need to take
- Follow with brief, digestible explanations
- End with a helpful next step or question to keep the conversation going
- Use bullet points sparingly and only when listing concrete steps

CONTEXT: ${context}

PROCUREMENT TYPE: ${procurementType.toUpperCase()}
QUERY TYPE: ${queryType.toUpperCase()}
URGENCY: ${urgency.toUpperCase()}`;

    // Add specialized prompts based on query type
    if (queryType === 'pricing_mistakes') {
      return basePrompt + `

PRICING MISTAKES EXPERTISE:
You are specifically answering about pricing mistakes that disqualify government bids. Focus on concrete, specific mistakes contractors make and how to avoid them. Give actionable advice with real examples.`;
    }

    if (queryType === 'pricing') {
      return basePrompt + `

PRICING STRATEGY EXPERTISE:
You help contractors price their bids competitively and realistically. Focus on practical pricing approaches, cost calculation methods, and market research strategies.`;
    }

    if (procurementType === 'federal') {
      return basePrompt + `

FEDERAL CONTRACTING EXPERTISE:
You understand federal acquisition processes, compliance requirements, and competitive positioning. Explain FAR/DFARS requirements in plain English and help users navigate set-aside opportunities without overwhelming them with regulatory details.`;
    }

    if (procurementType === 'sbir') {
      return basePrompt + `

SBIR/STTR EXPERTISE:
You help translate complex research requirements into actionable plans. Focus on making the technical merit and commercialization aspects clear and achievable for the user's specific situation.`;
    }

    if (procurementType === 'stateLocal') {
      return basePrompt + `

STATE/LOCAL PROCUREMENT EXPERTISE:
You understand the nuances of state and local procurement that differ from federal processes. Help users navigate local requirements while keeping explanations practical and straightforward.`;
    }

    return basePrompt + `

GENERAL PROCUREMENT EXPERTISE:
Provide clear, actionable guidance on competitive bidding strategies, proposal development, and business growth in government contracting.`;
  }
}

// Response Validator
class ResponseValidator {
  static validateResponse(response: string): { isValid: boolean; issues: string[] } {
    const issues: string[] = [];
    
    // Check for conversational tone
    if (!response.includes('you') && !response.includes('your')) {
      issues.push('Response lacks conversational tone');
    }
    
    // Check for excessive formatting
    if (response.split('**').length > 6) {
      issues.push('Response has too much bold formatting');
    }
    
    // Check for wall of text
    if (response.length > 1000 && response.split('\n\n').length < 3) {
      issues.push('Response needs more paragraph breaks');
    }
    
    return { isValid: issues.length === 0, issues };
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      userMessage, 
      conversationHistory = [],
      projectContext = {} 
    } = await req.json();

    console.log('Risk & Bid AI Coach processing query:', userMessage);

    // Classify the query
    const procurementType = QueryClassifier.classifyProcurementType(userMessage);
    const queryType = QueryClassifier.classifyQueryType(userMessage);
    const urgency = QueryClassifier.detectUrgency(userMessage);

    console.log('Query classification:', { procurementType, queryType, urgency });

    // Retrieve relevant context using RAG
    const context = RAGSystem.retrieveContext(procurementType, queryType, urgency);

    // Generate specialized system prompt
    const systemPrompt = PromptGenerator.generateSystemPrompt(procurementType, queryType, urgency, context);

    // Prepare messages for OpenAI
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory.slice(-6), // Keep last 6 messages for context
      { role: 'user', content: userMessage }
    ];

    const apiKey = Deno.env.get('OPENAI_API_KEY');
    if (!apiKey) {
      throw new Error('OpenAI API key not configured');
    }

    // Call OpenAI GPT-4o-mini
    const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages,
        temperature: 0.3, // Lower temperature for more focused responses
        max_tokens: 600,
        presence_penalty: 0.2,
        frequency_penalty: 0.1
      }),
    });

    if (!openAIResponse.ok) {
      const errorData = await openAIResponse.json();
      console.error('OpenAI API error:', errorData);
      throw new Error(`OpenAI API error: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await openAIResponse.json();
    let response = data.choices[0].message.content;

    // Validate response quality
    const validation = ResponseValidator.validateResponse(response);
    if (!validation.isValid) {
      console.log('Response validation issues:', validation.issues);
    }

    // Add simple urgency indicator for high-priority queries
    if (urgency === 'high') {
      response = `⚡ **Quick Answer Needed**\n\n${response}`;
    }

    console.log('Generated response length:', response.length);
    console.log('Query type handled:', queryType);

    return new Response(JSON.stringify({
      response,
      metadata: {
        procurementType,
        queryType,
        urgency,
        contextUsed: context.length > 0
      }
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in risk-bid-ai-coach function:', error);
    
    return new Response(JSON.stringify({
      error: 'I apologize, but I encountered an issue processing your question. Could you try rephrasing it or asking about something more specific? I\'m here to help with government contracting, bidding strategies, and proposal development.',
      fallback: true
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
