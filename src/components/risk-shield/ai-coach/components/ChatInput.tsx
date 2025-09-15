
import React from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ChatInputProps {
  inputMessage: string;
  setInputMessage: (message: string) => void;
  onSendMessage: () => void;
  isTyping: boolean;
  inputRef: React.RefObject<HTMLInputElement>;
}

const ChatInput: React.FC<ChatInputProps> = ({
  inputMessage,
  setInputMessage,
  onSendMessage,
  isTyping,
  inputRef
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  return (
    <div className="p-4 bg-white">
      <div className="flex gap-2">
        <Input
          ref={inputRef}
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about bidding, compliance, pricing, team management..."
          disabled={isTyping}
          className="flex-1 focus:border-[#004aad] focus:ring-[#004aad]/10"
        />
        <Button
          onClick={onSendMessage}
          disabled={!inputMessage.trim() || isTyping}
          className="bg-[#004aad] hover:bg-[#003b8e] text-white px-4"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
      <div className="text-xs text-gray-500 mt-2 text-center">
        AI responses are generated based on government contracting best practices
      </div>
    </div>
  );
};

export default ChatInput;
