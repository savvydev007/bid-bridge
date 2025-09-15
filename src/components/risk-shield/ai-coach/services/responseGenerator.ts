import { ConversationContext } from './conversationMemory';
import { openAIService, OpenAIResponseRequest } from './openAIService';

export interface ResponseContext {
  keywords: string[];
  questionType: string;
  conversationContext: ConversationContext;
  isUrgent: boolean;
  corrections: string[];
}

export class ResponseGeneratorService {
  private conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = [];

  addToHistory(content: string, isUser: boolean) {
    this.conversationHistory.push({
      role: isUser ? 'user' : 'assistant',
      content
    });
    
    // Keep only last 10 messages to prevent context overflow
    if (this.conversationHistory.length > 10) {
      this.conversationHistory = this.conversationHistory.slice(-10);
    }
  }

  async generateResponse(context: ResponseContext, userMessage: string): Promise<string> {
    try {
      // Add user message to history
      this.addToHistory(userMessage, true);

      // Build request for OpenAI service
      const request: OpenAIResponseRequest = {
        userMessage,
        conversationHistory: this.conversationHistory,
        context: {
          projectPhase: context.conversationContext.projectPhase,
          hasWonContract: context.conversationContext.hasWonContract,
          discussedTopics: context.conversationContext.discussedTopics
        }
      };

      // Get AI-generated response
      const aiResponse = await openAIService.generateResponse(request);
      
      // Add AI response to history
      this.addToHistory(aiResponse, false);

      // Add spell correction acknowledgment if needed
      let finalResponse = aiResponse;
      if (context.corrections.length > 0) {
        const correctionNote = `*I understood: ${context.corrections.map(c => c.split(' → ')[1]).join(', ')}*\n\n`;
        finalResponse = correctionNote + aiResponse;
      }

      return finalResponse;
    } catch (error) {
      console.error('Error generating AI response:', error);
      return this.getFallbackResponse(context, userMessage);
    }
  }

  private getFallbackResponse(context: ResponseContext, userMessage: string): string {
    const { keywords, questionType, conversationContext, isUrgent, corrections } = context;

    let response = '';
    
    if (corrections.length > 0) {
      response += `I understood: ${corrections.map(c => c.split(' → ')[1]).join(', ')}.\n\n`;
    }

    // Handle post-award scenarios
    if (conversationContext.hasWonContract || 
        conversationContext.projectPhase === 'post-award' ||
        keywords.includes('winning')) {
      return response + (isUrgent 
        ? "🎉 Congratulations on winning! **IMMEDIATE STEPS:**\n\n1. **Review the awarded proposal** - Confirm all deliverables and timelines\n2. **Assign internal teams** to specific tasks and responsibilities\n3. **Schedule kickoff call** with the client within 48 hours\n4. **Set up project tracking** systems and communication protocols\n5. **Begin resource mobilization** for immediate project needs\n\n⚡ Need help with any specific step? Ask me!"
        : "🎉 Congratulations on winning the contract! Here's your post-award roadmap:\n\n**Week 1:**\n• Review awarded proposal thoroughly\n• Assign project teams and responsibilities\n• Schedule client kickoff meeting\n• Set up project management systems\n\n**Week 2-3:**\n• Begin resource mobilization\n• Finalize subcontractor agreements\n• Establish communication protocols\n• Create detailed project timeline\n\nWhat specific area would you like me to help you plan?");
    }

    // Handle specific topics
    if (keywords.includes('pricing') || keywords.includes('budget') || keywords.includes('cost')) {
      return response + "**Pricing Strategy for Government Bids:**\n\n**Cost Categories:**\n• Direct Labor (wages + benefits)\n• Materials & Equipment\n• Overhead (facilities, admin, etc.)\n• Profit Margin (8-15% typical)\n\n**Pro Tips:**\n• Research comparable contracts\n• Factor in compliance costs\n• Include performance bond costs\n• Plan for potential changes\n\nNeed help calculating any specific cost category?";
    }

    if (keywords.includes('subcontractor')) {
      return response + "**Subcontractor Management Best Practices:**\n\n• **Pre-qualification** process\n• **Clear scope definition**\n• **Regular communication**\n• **Performance monitoring**\n• **Payment terms alignment**\n\nWhat subcontractor challenge can I help you solve?";
    }

    if (keywords.includes('compliance')) {
      return response + "**Compliance During Bidding:**\n\n✅ **Must-Have Documents:**\n• Business registrations (SAM, state licenses)\n• Insurance certificates\n• Financial statements\n• Past performance references\n\n✅ **Proposal Requirements:**\n• Follow RFP format exactly\n• Meet all submission deadlines\n• Include required certifications\n• Address evaluation criteria\n\nWhat compliance area needs attention?";
    }

    // Default response
    return response + "I'm here to help with government contracting, bidding strategies, risk management, and proposal development. What specific challenge are you facing?";
  }
}

export const responseGenerator = new ResponseGeneratorService();
