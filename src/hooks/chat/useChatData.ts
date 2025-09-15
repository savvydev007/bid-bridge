
import { useState } from 'react';
import { useChatConversations } from './useChatConversations';
import { useChatMessages } from './useChatMessages';
import { useChatConversationCreation } from './useChatConversationCreation';

export const useChatData = () => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  const {
    conversations,
    conversationsLoading,
    deleteConversation,
    isDeletingConversation
  } = useChatConversations();

  const {
    messages,
    messagesLoading,
    sendMessage,
    isSendingMessage
  } = useChatMessages(selectedConversation);

  const {
    createConversation,
    isCreatingConversation
  } = useChatConversationCreation();

  const handleCreateConversation = async (
    type: 'direct' | 'group',
    participantIds: string[],
    name?: string
  ) => {
    const conversation = await createConversation({ type, participantIds, name });
    setSelectedConversation(conversation.id);
    return conversation;
  };

  const handleDeleteConversation = async (conversationId: string) => {
    await deleteConversation(conversationId);
    
    // If the deleted conversation was selected, clear the selection
    if (selectedConversation === conversationId) {
      setSelectedConversation(null);
    }
  };

  return {
    conversations,
    conversationsLoading,
    messages,
    messagesLoading,
    selectedConversation,
    setSelectedConversation,
    sendMessage,
    isSendingMessage,
    createConversation: handleCreateConversation,
    isCreatingConversation,
    deleteConversation: handleDeleteConversation,
    isDeletingConversation
  };
};

// Re-export types for backward compatibility
export type { ChatMessage, ChatConversation } from './types';
