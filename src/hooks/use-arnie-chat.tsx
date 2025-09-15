
import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function useArnieChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<{message: string; type?: string} | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  // Add initial greeting message from ARNIE
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { 
          role: 'assistant', 
          content: "Hey there! It's ARNIE, your AI assistant for BIDBridgeVen. Ask me anything about BIDBridgeVen—features, how it works, or tips to get the most out of it. I'm here to help!" 
        }
      ]);
    }
  }, [isOpen, messages.length]);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = { role: 'user', content };
    
    // Update UI immediately with user message
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setIsLoading(true);
    setError(null);
    
    try {
      // Prepare messages for API, excluding system messages
      const apiMessages = [...messages, userMessage].map(({ role, content }) => ({
        role: role === 'assistant' ? 'assistant' : 'user',
        content
      }));
      
      // Call the Supabase Edge Function
      const { data, error } = await supabase.functions.invoke('chat-with-arnie', {
        body: { messages: apiMessages }
      });
      
      if (error) {
        console.error('Edge function error:', error);
        throw new Error(error.message);
      }
      
      if (data.error) {
        console.error('Chat response error:', data.error);
        throw new Error(data.error);
      }
      
      // Add ARNIE's response to the messages
      setMessages(prevMessages => [
        ...prevMessages, 
        { role: 'assistant', content: data.reply }
      ]);
    } catch (error: any) {
      console.error('Failed to get chat response:', error);
      
      // Handle error based on error object
      const errorType = error.cause?.type;
      const isQuotaError = errorType === 'quota_exceeded' || 
                          (error.message && error.message.includes('quota'));
      
      const errorMessage = isQuotaError
        ? "Sorry, ARNIE's AI service has reached its usage limit. Please contact support for assistance."
        : "Sorry, I couldn't process your request. Please try again later.";
      
      setError({ 
        message: errorMessage,
        type: isQuotaError ? 'quota_exceeded' : 'general_error'
      });
      
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    // Optionally retry the last user message if there was one
    const lastUserMessage = [...messages].reverse().find(msg => msg.role === 'user');
    if (lastUserMessage) {
      handleSendMessage(lastUserMessage.content);
    }
  };

  const openChat = () => setIsOpen(true);
  const closeChat = () => setIsOpen(false);

  return {
    messages,
    isLoading,
    error,
    messagesEndRef,
    isOpen,
    handleSendMessage,
    handleRetry,
    openChat,
    closeChat
  };
}
