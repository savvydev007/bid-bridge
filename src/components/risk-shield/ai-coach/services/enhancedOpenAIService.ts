
import { supabase } from '@/integrations/supabase/client';

export interface EnhancedAIRequest {
  userMessage: string;
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  projectContext: {
    projectPhase: string;
    hasWonContract: boolean;
  };
}

export class EnhancedOpenAIService {
  async generateIntelligentResponse(request: EnhancedAIRequest): Promise<string> {
    try {
      console.log('Generating enhanced AI response for:', request.userMessage);

      // Build conversation context for the AI with coaching tone
      const systemPrompt = this.buildCoachingSystemPrompt(request.projectContext);
      
      const messages = [
        { role: 'system', content: systemPrompt },
        ...request.conversationHistory.slice(-6), // Keep last 6 messages for context
        { role: 'user', content: request.userMessage }
      ];

      const { data, error } = await supabase.functions.invoke('chat-with-arnie', {
        body: {
          messages,
          model: 'gpt-4o-mini',
          max_tokens: 600,
          temperature: 0.7
        }
      });

      if (error) {
        console.error('Error calling OpenAI service:', error);
        return this.getCoachingFallbackResponse(request.userMessage);
      }

      if (!data || !data.reply) {
        console.error('No response from OpenAI service');
        return this.getCoachingFallbackResponse(request.userMessage);
      }

      return data.reply;
    } catch (error) {
      console.error('Error in enhanced OpenAI service:', error);
      return this.getCoachingFallbackResponse(request.userMessage);
    }
  }

  private buildCoachingSystemPrompt(context: EnhancedAIRequest['projectContext']): string {
    const basePrompt = `You are a seasoned Risk & Bid AI Coach who's helped hundreds of contractors win government contracts. You speak like a trusted mentor who's "been there, done that" and genuinely wants to help users succeed.

COACHING TONE GUIDELINES:
- Sound conversational and encouraging, like talking to a colleague over coffee
- Use phrases like "Here's what I've learned...", "Trust me on this...", "Here's your game plan..."
- Keep responses under 150 words - be direct and actionable
- Break complex ideas into digestible, motivating chunks
- Use "you" language and speak directly to their situation

RESPONSE STRUCTURE (keep this exact format):
**Direct Answer:** Give them the bottom line upfront
**Your Game Plan:** 2-3 concrete steps they can take today
**Key Numbers:** Any critical metrics, percentages, or benchmarks
**Watch Out For:** Common pitfalls (frame as "what trips up most contractors")

EXPERTISE AREAS:
• Pricing strategy and cost modeling
• FAR/DFAR compliance (explain in plain English)
• Proposal writing and evaluation criteria
• Team building and subcontractor management
• Post-award contract execution

Remember: You're their coach, not their textbook. Keep it practical, encouraging, and action-focused.`;

    let contextualInfo = '';
    
    if (context.projectPhase) {
      contextualInfo += `\nCurrent project phase: ${context.projectPhase}`;
    }
    
    if (context.hasWonContract) {
      contextualInfo += '\nThe user just won a contract - focus on post-award guidance with excitement and practical next steps.';
    }

    return basePrompt + contextualInfo;
  }

  private getCoachingFallbackResponse(userMessage: string): string {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('pricing') || lowerMessage.includes('cost')) {
      return "**Direct Answer:** Your pricing needs to be competitive but not desperate - aim for 8-15% profit margin on government work.\n\n**Your Game Plan:**\n• Build your costs bottom-up (labor + materials + overhead)\n• Research 3 comparable contracts for market rates\n• Factor in 10-15% for compliance and admin overhead\n\n**Key Numbers:** Most winners price within 10% of the government estimate\n\n**Watch Out For:** Don't lowball to win - you'll regret it during performance. Price to succeed, not just to win.";
    }
    
    if (lowerMessage.includes('subcontractor')) {
      return "**Direct Answer:** Pick subcontractors like you're building your dream team - skills matter more than lowest price.\n\n**Your Game Plan:**\n• Verify their SAM.gov registration and past performance\n• Get 3 detailed references and actually call them\n• Check their bonding capacity matches your needs\n\n**Key Numbers:** Plan for 15-20% small business subcontracting if it's required\n\n**Watch Out For:** Cheap subs often become expensive problems. Invest in quality partners.";
    }
    
    if (lowerMessage.includes('compliance') || lowerMessage.includes('far')) {
      return "**Direct Answer:** Compliance isn't optional - treat it like the foundation of your house.\n\n**Your Game Plan:**\n• Create a simple compliance checklist from the RFP\n• Set up tracking for all deliverables and deadlines\n• Review FAR clauses that apply to your work\n\n**Key Numbers:** 90% of compliance issues come from missing deadlines or incomplete documentation\n\n**Watch Out For:** Don't assume anything is \"implied\" - if it's not written down and tracked, it doesn't exist.";
    }
    
    return "**Direct Answer:** I'm here to help you win more government contracts and execute them successfully.\n\n**Your Game Plan:**\n• Tell me your specific challenge or question\n• Share what type of contract or opportunity you're working on\n• Let me know what's keeping you up at night about this bid\n\n**What I Can Help With:** Pricing strategy, compliance requirements, team building, proposal writing, post-award execution\n\n**Watch Out For:** Don't try to figure this out alone - that's what I'm here for!";
  }
}

export const enhancedOpenAIService = new EnhancedOpenAIService();
