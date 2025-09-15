
export interface ConversationContext {
  projectPhase: 'pre-bid' | 'bidding' | 'post-award' | 'unknown';
  hasWonContract: boolean;
  discussedTopics: string[];
  userRole?: string;
  companyContext?: string;
  lastQuestionType?: string;
}

class ConversationMemoryService {
  private context: ConversationContext = {
    projectPhase: 'unknown',
    hasWonContract: false,
    discussedTopics: [],
  };

  updateContext(message: string, isUserMessage: boolean = true) {
    if (!isUserMessage) return;

    const lowerMessage = message.toLowerCase();

    // Better detection for winning/post-award scenarios
    if (lowerMessage.includes('won') || lowerMessage.includes('awarded') || 
        lowerMessage.includes('after winning') || lowerMessage.includes('we got the contract') ||
        lowerMessage.includes('winning') || lowerMessage.includes('won the bid')) {
      this.context.hasWonContract = true;
      this.context.projectPhase = 'post-award';
    } else if (lowerMessage.includes('bidding') || lowerMessage.includes('proposal') || lowerMessage.includes('rfp')) {
      this.context.projectPhase = 'bidding';
    } else if (lowerMessage.includes('looking for') || lowerMessage.includes('considering') || lowerMessage.includes('planning to bid')) {
      this.context.projectPhase = 'pre-bid';
    }

    // Enhanced topic tracking
    const topics = ['subcontractor', 'compliance', 'pricing', 'budget', 'team', 'staff', 'risk', 'timeline', 'deliverables', 'contract', 'award'];
    topics.forEach(topic => {
      if (lowerMessage.includes(topic) && !this.context.discussedTopics.includes(topic)) {
        this.context.discussedTopics.push(topic);
      }
    });

    // Better question type detection
    if (lowerMessage.includes('what should') || lowerMessage.includes('next step') || lowerMessage.includes('what do')) {
      this.context.lastQuestionType = 'guidance';
    } else if (lowerMessage.includes('how to') || lowerMessage.includes('how can')) {
      this.context.lastQuestionType = 'how-to';
    } else if (lowerMessage.includes('help') || lowerMessage.includes('assist')) {
      this.context.lastQuestionType = 'help-request';
    }
  }

  getContext(): ConversationContext {
    return { ...this.context };
  }

  reset() {
    this.context = {
      projectPhase: 'unknown',
      hasWonContract: false,
      discussedTopics: [],
    };
  }
}

export const conversationMemory = new ConversationMemoryService();
