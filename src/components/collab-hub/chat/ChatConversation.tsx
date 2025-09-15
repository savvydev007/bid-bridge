
import React, { useState, useRef, useEffect } from 'react';
import { User, ChevronLeft, SendHorizontal, Paperclip, MoreVertical } from 'lucide-react';
import { useChat, type ChatConversation } from '@/hooks/use-chat';
import { useAuth } from '@/hooks/use-auth';
import { LoaderCircle } from 'lucide-react';

interface ChatConversationProps {
  conversation: ChatConversation;
  onBack: () => void;
}

const ChatConversation: React.FC<ChatConversationProps> = ({ conversation, onBack }) => {
  const [newMessage, setNewMessage] = useState('');
  const { user } = useAuth();
  const { messages, messagesLoading, sendMessage, isSendingMessage } = useChat();
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() && !isSendingMessage) {
      sendMessage({ 
        conversationId: conversation.id, 
        content: newMessage.trim() 
      });
      setNewMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat header */}
      <div className="p-3 border-b flex items-center gap-3">
        <button 
          onClick={onBack}
          className="md:hidden p-1 rounded-full hover:bg-gray-100"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        
        {conversation.is_group ? (
          <div className="relative h-8 w-8 bg-[#007bff]/10 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-[#007bff]" />
            <div className="absolute -right-1 -bottom-1 h-4 w-4 bg-[#004aad]/10 rounded-full flex items-center justify-center">
              <User className="h-2 w-2 text-[#004aad]" />
            </div>
          </div>
        ) : (
          <div className="h-8 w-8 bg-[#007bff]/10 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-[#007bff]" />
          </div>
        )}
        
        <div className="flex-1">
          <h3 className="font-medium">{conversation.name}</h3>
          {conversation.is_group && conversation.participants && (
            <p className="text-xs text-gray-500">
              {conversation.participants.length} participants
            </p>
          )}
        </div>
        
        <button className="p-1 rounded-full hover:bg-gray-100">
          <MoreVertical className="h-5 w-5 text-gray-500" />
        </button>
      </div>
      
      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messagesLoading ? (
          <div className="flex justify-center items-center py-8">
            <LoaderCircle className="h-6 w-6 animate-spin text-[#007bff]" />
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isSelf = msg.sender_id === user?.id;
            return (
              <div 
                key={msg.id} 
                className={`flex ${isSelf ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[75%] ${
                  isSelf 
                    ? 'bg-[#007bff] text-white' 
                    : 'bg-gray-100 text-gray-800'
                } rounded-lg p-3`}>
                  {conversation.is_group && !isSelf && (
                    <p className="text-xs font-medium mb-1">
                      {msg.sender_name || 'Unknown User'}
                    </p>
                  )}
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  <p className="text-xs text-right mt-1 opacity-70">
                    {new Date(msg.created_at).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messageEndRef} />
      </div>
      
      {/* Message input */}
      <div className="p-3 border-t">
        <div className="flex gap-2">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Paperclip className="h-5 w-5 text-gray-500" />
          </button>
          
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 border rounded-md p-2 resize-none min-h-10 max-h-32"
            disabled={isSendingMessage}
          />
          
          <button 
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || isSendingMessage}
            className="bg-[#007bff] text-white p-2 rounded-md hover:bg-[#007bff]/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSendingMessage ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <SendHorizontal className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatConversation;
