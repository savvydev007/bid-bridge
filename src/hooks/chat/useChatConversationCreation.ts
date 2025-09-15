
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner';

export const useChatConversationCreation = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Helper function to find existing direct conversation
  const findExistingDirectConversation = async (participantIds: string[]) => {
    if (!user || participantIds.length !== 1) return null;

    const otherUserId = participantIds[0];
    
    // Get team member details to find their user_id
    const { data: teamMember, error: teamError } = await supabase
      .from('team_members')
      .select('user_id')
      .eq('id', otherUserId)
      .single();

    if (teamError || !teamMember?.user_id) {
      console.error('Error fetching team member:', teamError);
      return null;
    }

    // Find conversations where both users are participants and it's not a group
    const { data: existingConversations, error } = await supabase
      .from('chat_conversations')
      .select(`
        *,
        chat_participants(user_id)
      `)
      .eq('is_group', false);

    if (error) {
      console.error('Error checking for existing conversations:', error);
      return null;
    }

    // Find a direct conversation between the current user and the selected team member
    const directConversation = existingConversations?.find(conv => {
      const participantUserIds = conv.chat_participants?.map((p: any) => p.user_id) || [];
      return participantUserIds.length === 2 && 
             participantUserIds.includes(user.id) && 
             participantUserIds.includes(teamMember.user_id);
    });

    return directConversation || null;
  };

  // Create conversation mutation
  const createConversation = useMutation({
    mutationFn: async ({ 
      type, 
      participantIds, 
      name 
    }: { 
      type: 'direct' | 'group'; 
      participantIds: string[]; 
      name?: string; 
    }) => {
      if (!user) throw new Error('User not authenticated');

      console.log('Creating conversation with:', { type, participantIds, name, currentUser: user.id });

      // Check for existing direct conversation
      if (type === 'direct') {
        const existingConversation = await findExistingDirectConversation(participantIds);
        if (existingConversation) {
          console.log('Found existing direct conversation:', existingConversation.id);
          return existingConversation;
        }
      }

      // Get team member details for participants
      const { data: teamMembers, error: teamError } = await supabase
        .from('team_members')
        .select('full_name, user_id')
        .in('id', participantIds);

      if (teamError) {
        console.error('Error fetching team members:', teamError);
        throw teamError;
      }

      console.log('Found team members:', teamMembers);

      // Create conversation name if not provided
      let conversationName = name;
      if (!conversationName) {
        if (type === 'direct' && teamMembers.length === 1) {
          conversationName = teamMembers[0].full_name;
        } else {
          conversationName = teamMembers.map(m => m.full_name).join(', ');
        }
      }

      console.log('Creating conversation with name:', conversationName);

      // Create conversation
      const { data: conversation, error: convError } = await supabase
        .from('chat_conversations')
        .insert({
          name: conversationName,
          created_by: user.id,
          is_group: type === 'group'
        })
        .select()
        .single();

      if (convError) {
        console.error('Error creating conversation:', convError);
        throw convError;
      }

      console.log('Created conversation:', conversation);

      // Add current user as participant
      const participantsToAdd = [
        { conversation_id: conversation.id, user_id: user.id }
      ];

      // Add selected team members as participants (using their user_ids)
      for (const teamMember of teamMembers) {
        if (teamMember.user_id && teamMember.user_id !== user.id) {
          participantsToAdd.push({
            conversation_id: conversation.id,
            user_id: teamMember.user_id
          });
        }
      }

      console.log('Adding participants:', participantsToAdd);

      const { error: participantError } = await supabase
        .from('chat_participants')
        .insert(participantsToAdd);

      if (participantError) {
        console.error('Error adding participants:', participantError);
        throw participantError;
      }

      console.log('Successfully created conversation and added participants');
      return conversation;
    },
    onSuccess: (conversation) => {
      console.log('Conversation created successfully:', conversation);
      queryClient.invalidateQueries({ queryKey: ['chat-conversations'] });
      toast.success('Chat created successfully');
    },
    onError: (error) => {
      console.error('Error creating conversation:', error);
      toast.error('Failed to create chat: ' + error.message);
    }
  });

  return {
    createConversation: createConversation.mutateAsync,
    isCreatingConversation: createConversation.isPending
  };
};
