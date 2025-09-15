

import React from 'react';
import { Bot, User } from 'lucide-react';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAIContent = (content: string) => {
    // Enhanced formatting for better readability of expert responses
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/• /g, '• ')
      .replace(/\n/g, '<br />')
      .replace(/(\d+\.)/g, '<strong>$1</strong>');
  };

  return (
    <div className={`flex items-start gap-3 ${message.isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        message.isUser 
          ? 'bg-[#007bff] text-white' 
          : 'bg-gradient-to-br from-[#004aad] to-[#007bff] text-white'
      }`}>
        {message.isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
      </div>

      {/* Message Content Container */}
      <div className={`flex flex-col max-w-[85%] ${message.isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          message.isUser 
            ? 'bg-[#007bff] text-white rounded-tr-md' 
            : 'bg-white text-gray-900 rounded-tl-md shadow-sm'
        }`}>
          {message.isUser ? (
            <div className="whitespace-pre-wrap text-sm leading-relaxed text-left">
              {message.content}
            </div>
          ) : (
            <div 
              className="text-sm leading-relaxed prose prose-sm max-w-none text-left"
              style={{ textAlign: 'left' }}
              dangerouslySetInnerHTML={{ 
                __html: formatAIContent(message.content)
              }}
            />
          )}
        </div>
        
        {/* Timestamp */}
        <div className={`text-xs text-gray-500 mt-1 px-1 ${message.isUser ? 'text-right' : 'text-left'}`}>
          {formatTimestamp(message.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

