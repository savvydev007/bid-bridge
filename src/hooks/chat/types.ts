
export interface ChatMessage {
  id: string;
  content: string;
  sender_id: string;
  conversation_id: string;
  created_at: string;
  sender_name?: string;
}

export interface ChatConversation {
  id: string;
  name: string;
  created_by: string;
  is_group: boolean;
  created_at: string;
  updated_at: string;
  participant_count?: number;
  last_message?: string;
}
