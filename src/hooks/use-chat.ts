
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './use-auth';
import { useEffect, useState } from 'react';

export interface ChatConversation {
  id: string;
  name: string;
  is_group: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
  last_message?: string;
  last_message_time?: string;
  participants?: Array<{ id: string; full_name: string; email?: string }>;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender_id: string;
  sender_name?: string;
  conversation_id: string;
  created_at: string;
}

export interface ChatParticipant {
  id: string;
  conversation_id: string;
  user_id: string;
  joined_at: string;
}

export const useChat = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Active conversation state - DECLARE THIS FIRST
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  // Fetch conversations with participants
  const {
    data: conversations = [],
    isLoading: conversationsLoading,
    error: conversationsError,
  } = useQuery({
    queryKey: ['conversations', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];

      // First get conversations where user is a participant
      const { data: participantData, error: participantError } = await supabase
        .from('chat_participants')
        .select('conversation_id')
        .eq('user_id', user.id);

      if (participantError) throw participantError;

      const conversationIds = participantData?.map(p => p.conversation_id) || [];
      
      if (conversationIds.length === 0) return [];

      // Get conversation details
      const { data: conversationsData, error: conversationsError } = await supabase
        .from('chat_conversations')
        .select('*')
        .in('id', conversationIds)
        .order('updated_at', { ascending: false });

      if (conversationsError) throw conversationsError;

      // Get participants for each conversation
      const conversationsWithParticipants = await Promise.all(
        (conversationsData || []).map(async (conv) => {
          // Get participant user IDs
          const { data: participantIds, error: participantsError } = await supabase
            .from('chat_participants')
            .select('user_id')
            .eq('conversation_id', conv.id);

          if (participantsError) {
            console.error('Error fetching participants:', participantsError);
          }

          const userIds = participantIds?.map(p => p.user_id) || [];
          const participantsList: Array<{ id: string; full_name: string; email?: string }> = [];

          // Get user details from both user_profiles and organization_users
          for (const userId of userIds) {
            let userData = null;

            // Try user_profiles first
            const { data: userProfile } = await supabase
              .from('user_profiles')
              .select('user_id, full_name')
              .eq('user_id', userId)
              .single();

            if (userProfile?.full_name) {
              userData = {
                id: userId,
                full_name: userProfile.full_name,
              };
            } else {
              // Try organization_users
              const { data: orgUser } = await supabase
                .from('organization_users')
                .select('user_id, full_name, email')
                .eq('user_id', userId)
                .single();

              if (orgUser?.full_name) {
                userData = {
                  id: userId,
                  full_name: orgUser.full_name,
                  email: orgUser.email,
                };
              }
            }

            if (userData) {
              participantsList.push(userData);
            } else {
              // Fallback for unknown users
              participantsList.push({
                id: userId,
                full_name: 'Unknown User',
              });
            }
          }

          // Get last message
          const { data: lastMessage } = await supabase
            .from('chat_messages')
            .select('content, created_at')
            .eq('conversation_id', conv.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .single();

          return {
            ...conv,
            participants: participantsList,
            last_message: lastMessage?.content,
            last_message_time: lastMessage?.created_at,
          } as ChatConversation;
        })
      );

      return conversationsWithParticipants;
    },
    enabled: !!user?.id,
  });

  // Fetch messages for active conversation
  const {
    data: messages = [],
    isLoading: messagesLoading,
    error: messagesError,
  } = useQuery({
    queryKey: ['chat-messages', activeConversationId],
    queryFn: async () => {
      if (!activeConversationId) return [];

      const { data, error } = await supabase
        .from('chat_messages')
        .select(`
          id,
          content,
          sender_id,
          conversation_id,
          created_at
        `)
        .eq('conversation_id', activeConversationId)
        .order('created_at', { ascending: true });

      if (error) throw error;

      // Get sender names for messages
      const messagesWithSenders = await Promise.all(
        (data || []).map(async (message) => {
          let senderName = 'Unknown User';
          
          // Try to get from user_profiles first
          const { data: userProfile } = await supabase
            .from('user_profiles')
            .select('full_name')
            .eq('user_id', message.sender_id)
            .single();

          if (userProfile?.full_name) {
            senderName = userProfile.full_name;
          } else {
            // Try organization_users
            const { data: orgUser } = await supabase
              .from('organization_users')
              .select('full_name')
              .eq('user_id', message.sender_id)
              .single();

            if (orgUser?.full_name) {
              senderName = orgUser.full_name;
            }
          }

          return {
            ...message,
            sender_name: senderName,
          } as ChatMessage;
        })
      );

      return messagesWithSenders;
    },
    enabled: !!activeConversationId,
  });

  // Create conversation mutation
  const createConversationMutation = useMutation({
    mutationFn: async ({
      name,
      participantIds,
      isGroup,
    }: {
      name: string;
      participantIds: string[];
      isGroup: boolean;
    }) => {
      if (!user?.id) throw new Error('User not authenticated');

      // Create conversation
      const { data: conversation, error: conversationError } = await supabase
        .from('chat_conversations')
        .insert({
          name,
          is_group: isGroup,
          created_by: user.id,
        })
        .select()
        .single();

      if (conversationError) throw conversationError;

      // Add participants (including creator)
      const allParticipantIds = [...new Set([user.id, ...participantIds])];
      const participantInserts = allParticipantIds.map(participantId => ({
        conversation_id: conversation.id,
        user_id: participantId,
      }));

      const { error: participantsError } = await supabase
        .from('chat_participants')
        .insert(participantInserts);

      if (participantsError) throw participantsError;

      return conversation;
    },
    onSuccess: (conversation) => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      setActiveConversationId(conversation.id);
    },
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({
      conversationId,
      content,
    }: {
      conversationId: string;
      content: string;
    }) => {
      if (!user?.id) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('chat_messages')
        .insert({
          conversation_id: conversationId,
          sender_id: user.id,
          content,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chat-messages', activeConversationId] });
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });

  // Set up real-time subscriptions
  useEffect(() => {
    if (!user?.id) return;

    console.log('Setting up real-time subscriptions for chat');

    // Subscribe to new messages
    const messagesChannel = supabase
      .channel('chat-messages-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
        },
        (payload) => {
          console.log('New message received:', payload);
          if (payload.new && typeof payload.new === 'object' && 'conversation_id' in payload.new) {
            const conversationId = (payload.new as any).conversation_id;
            if (conversationId) {
              queryClient.invalidateQueries({ 
                queryKey: ['chat-messages', conversationId] 
              });
              queryClient.invalidateQueries({ queryKey: ['conversations'] });
            }
          }
        }
      )
      .subscribe();

    // Subscribe to conversation changes
    const conversationsChannel = supabase
      .channel('chat-conversations-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'chat_conversations',
        },
        (payload) => {
          console.log('Conversation changed:', payload);
          queryClient.invalidateQueries({ queryKey: ['conversations'] });
        }
      )
      .subscribe();

    // Subscribe to participant changes
    const participantsChannel = supabase
      .channel('chat-participants-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'chat_participants',
        },
        (payload) => {
          console.log('Participants changed:', payload);
          if (payload.new && typeof payload.new === 'object' && 'conversation_id' in payload.new) {
            const conversationId = (payload.new as any).conversation_id;
            if (conversationId) {
              queryClient.invalidateQueries({ 
                queryKey: ['chat-messages', conversationId] 
              });
            }
          }
          queryClient.invalidateQueries({ queryKey: ['conversations'] });
        }
      )
      .subscribe();

    return () => {
      console.log('Cleaning up real-time subscriptions');
      supabase.removeChannel(messagesChannel);
      supabase.removeChannel(conversationsChannel);
      supabase.removeChannel(participantsChannel);
    };
  }, [user?.id, queryClient, activeConversationId]);

  return {
    // Data
    conversations,
    messages,
    activeConversationId,
    
    // Loading states
    conversationsLoading,
    messagesLoading,
    isCreatingConversation: createConversationMutation.isPending,
    isSendingMessage: sendMessageMutation.isPending,
    
    // Actions
    setActiveConversationId,
    createConversation: createConversationMutation.mutate,
    sendMessage: sendMessageMutation.mutate,
    
    // Errors
    conversationsError,
    messagesError,
  };
};
