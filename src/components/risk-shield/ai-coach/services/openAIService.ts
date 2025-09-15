
import { supabase } from '@/integrations/supabase/client';

export interface OpenAIResponseRequest {
  userMessage: string;
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  context?: {
    projectPhase?: string;
    hasWonContract?: boolean;
    discussedTopics?: string[];
  };
}

export class OpenAIService {
  async generateResponse(request: OpenAIResponseRequest): Promise<string> {
    try {
      console.log('Generating AI response for:', request.userMessage);

      // Build conversation context for the AI
      const systemPrompt = this.buildSystemPrompt(request.context);
      
      const messages = [
        { role: 'system', content: systemPrompt },
        ...request.conversationHistory.slice(-6), // Keep last 6 messages for context
        { role: 'user', content: request.userMessage }
      ];

      const { data, error } = await supabase.functions.invoke('chat-with-arnie', {
        body: {
          messages,
          model: 'gpt-4o-mini',
          max_tokens: 500,
          temperature: 0.7
        }
      });

      if (error) {
        console.error('Error calling OpenAI service:', error);
        return this.getFallbackResponse(request.userMessage);
      }

      if (!data || !data.response) {
        console.error('No response from OpenAI service');
        return this.getFallbackResponse(request.userMessage);
      }

      return data.response;
    } catch (error) {
      console.error('Error in OpenAI service:', error);
      return this.getFallbackResponse(request.userMessage);
    }
  }

  private buildSystemPrompt(context?: OpenAIResponseRequest['context']): string {
    const basePrompt = `You are a Risk & Bid AI Coach for government contracting. You provide expert, actionable advice on:

- Government bidding strategies and best practices
- Risk assessment and mitigation for contracts
- Compliance with FAR/DFAR regulations
- Team management and subcontractor coordination
- Pricing strategies and cost analysis
- Proposal writing and submission processes
- Post-award contract management

IMPORTANT GUIDELINES:
- Give specific, actionable advice rather than generic responses
- Use concrete examples when helpful
- Be direct and practical in your recommendations
- If you don't have enough information, ask clarifying questions
- Keep responses focused and under 150 words
- Use bullet points or numbered lists for clarity when appropriate`;

    let contextualInfo = '';
    
    if (context?.projectPhase) {
      contextualInfo += `\nCurrent project phase: ${context.projectPhase}`;
    }
    
    if (context?.hasWonContract) {
      contextualInfo += '\nThe user has recently won a contract and may need post-award guidance.';
    }
    
    if (context?.discussedTopics && context.discussedTopics.length > 0) {
      contextualInfo += `\nPreviously discussed topics: ${context.discussedTopics.join(', ')}`;
    }

    return basePrompt + contextualInfo;
  }

  private getFallbackResponse(userMessage: string): string {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('pricing') || lowerMessage.includes('cost')) {
      return "For government contract pricing, focus on: 1) Direct costs (labor, materials), 2) Overhead rates (typically 10-25%), 3) Profit margin (8-15% for government work), 4) Contingency (5-10%). Always justify your pricing with detailed breakdowns and market research.";
    }
    
    if (lowerMessage.includes('subcontractor')) {
      return "When selecting subcontractors: 1) Verify SAM.gov registration, 2) Check past performance references, 3) Confirm insurance and bonding capacity, 4) Ensure they meet small business goals if applicable, 5) Get detailed cost proposals. Document everything for compliance.";
    }
    
    if (lowerMessage.includes('compliance')) {
      return "Key compliance areas: 1) FAR/DFAR clause requirements, 2) Timely deliverable submissions, 3) Proper invoicing procedures, 4) Security clearance maintenance, 5) Reporting obligations. Set up tracking systems early and review requirements regularly.";
    }
    
    return "I'd be happy to help with your government contracting question. Could you provide more specific details about your situation so I can give you targeted advice?";
  }
}

export const openAIService = new OpenAIService();
