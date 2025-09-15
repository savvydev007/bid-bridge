import React, { useState, useRef, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';
import { enhancedOpenAIService, EnhancedAIRequest } from './services/enhancedOpenAIService';
import ChatMessage from './components/ChatMessage';
import TypingIndicator from './components/TypingIndicator';
import ChatInput from './components/ChatInput';
import ChatHeader from './components/ChatHeader';
import QuickStartQuestions from './components/QuickStartQuestions';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  metadata?: {
    procurementType?: string;
    queryType?: string;
    urgency?: string;
  };
}

interface RiskBidAICoachProps {
  className?: string;
}

const RiskBidAICoach: React.FC<RiskBidAICoachProps> = ({ className = '' }) => {
  const getInitialMessage = (): Message => ({
    id: '1',
    content: "🎯 **Your AI Procurement Expert is Ready**\n\nI'm your expert AI for Federal, State/Local, and SBIR/STTR contracting — here to give you clear, actionable guidance based on real procurement rules and strategy. I can help you build winning bids, meet compliance, price effectively, and manage your team.\n\n**I specialize in:**\n• **Pricing Strategy** - Cost models, market research, competitive positioning\n• **Compliance & Risk** - FAR/DFAR requirements, security protocols\n• **Bid Strategy** - Winning approaches, evaluation optimization\n• **Team Management** - Proposal processes, resource allocation\n• **Post-Award Success** - Contract management, performance metrics\n\n**Ask me anything - I'll give you direct, expert answers with specific steps you can implement today.**\n\nWhat's your most pressing contracting challenge right now?",
    isUser: false,
    timestamp: new Date()
  });

  const [messages, setMessages] = useState<Message[]>([getInitialMessage()]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  const handleRefresh = () => {
    setMessages([getInitialMessage()]);
    setInputMessage('');
    setIsTyping(false);
    setConversationHistory([]);
    
    // Focus the input after refresh
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
  };

  const generateIntelligentResponse = async (userMessage: string): Promise<string> => {
    try {
      const request: EnhancedAIRequest = {
        userMessage,
        conversationHistory,
        projectContext: {
          projectPhase: 'unknown',
          hasWonContract: false
        }
      };

      return await enhancedOpenAIService.generateIntelligentResponse(request);
    } catch (error) {
      console.error('Error generating intelligent response:', error);
      return "I apologize, but I encountered an issue processing your procurement question. Please try rephrasing your query with more specific details about your procurement type and the guidance you need.";
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    const newHistory = [...conversationHistory, { role: 'user' as const, content: currentInput }];
    setConversationHistory(newHistory);

    try {
      const content = await generateIntelligentResponse(currentInput);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setConversationHistory(prev => [...prev, { role: 'assistant', content }]);
    } catch (error) {
      console.error('Error generating AI response:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I apologize, but I'm having trouble generating a response right now. Please try asking your procurement question again, or provide more specific details about your situation.",
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuestionClick = (question: string) => {
    setInputMessage(question);
  };

  return (
    <Card className={`flex flex-col h-full ${className} bg-white shadow-none border-0`}>
      <ChatHeader onRefresh={handleRefresh} />

      <CardContent className="flex flex-col flex-1 p-0 bg-white">
        <ScrollArea className="flex-1 bg-white" ref={scrollAreaRef}>
          <div className="p-4 space-y-4 bg-white">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {isTyping && <TypingIndicator />}
          </div>
        </ScrollArea>

        {messages.length === 1 && (
          <QuickStartQuestions onQuestionClick={handleQuestionClick} />
        )}

        <ChatInput
          inputMessage={inputMessage}
          setInputMessage={setInputMessage}
          onSendMessage={handleSendMessage}
          isTyping={isTyping}
          inputRef={inputRef}
        />
      </CardContent>
    </Card>
  );
};

export default RiskBidAICoach;
