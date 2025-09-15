
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { ChatConversation } from './types';

export const useChatConversations = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Fetch conversations
  const { data: conversations = [], isLoading: conversationsLoading } = useQuery({
    queryKey: ['chat-conversations', user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('chat_conversations')
        .select(`
          *,
          chat_participants!inner(user_id)
        `)
        .eq('chat_participants.user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) {
        console.error('Error fetching conversations:', error);
        throw error;
      }
      return data as ChatConversation[];
    },
    enabled: !!user,
  });

  // Delete conversation mutation
  const deleteConversation = useMutation({
    mutationFn: async (conversationId: string) => {
      if (!user) throw new Error('User not authenticated');

      // First delete all messages in the conversation
      const { error: messagesError } = await supabase
        .from('chat_messages')
        .delete()
        .eq('conversation_id', conversationId);

      if (messagesError) {
        console.error('Error deleting messages:', messagesError);
        throw messagesError;
      }

      // Then delete all participants
      const { error: participantsError } = await supabase
        .from('chat_participants')
        .delete()
        .eq('conversation_id', conversationId);

      if (participantsError) {
        console.error('Error deleting participants:', participantsError);
        throw participantsError;
      }

      // Finally delete the conversation
      const { error: conversationError } = await supabase
        .from('chat_conversations')
        .delete()
        .eq('id', conversationId)
        .eq('created_by', user.id); // Only allow deletion by creator

      if (conversationError) {
        console.error('Error deleting conversation:', conversationError);
        throw conversationError;
      }

      return conversationId;
    },
    onSuccess: (deletedConversationId) => {
      console.log('Conversation deleted successfully:', deletedConversationId);
      queryClient.invalidateQueries({ queryKey: ['chat-conversations'] });
      toast.success('Conversation deleted successfully');
    },
    onError: (error) => {
      console.error('Error deleting conversation:', error);
      toast.error('Failed to delete conversation: ' + error.message);
    }
  });

  return {
    conversations,
    conversationsLoading,
    deleteConversation: deleteConversation.mutateAsync,
    isDeletingConversation: deleteConversation.isPending
  };
};
