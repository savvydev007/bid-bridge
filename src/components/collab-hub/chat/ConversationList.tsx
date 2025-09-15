
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, MessageCircle, Clock, Trash2, MoreHorizontal } from 'lucide-react';
import { ChatConversation } from '@/hooks/chat/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface ConversationListProps {
  conversations: ChatConversation[];
  selectedConversation: string | null;
  onSelectConversation: (id: string) => void;
  onDeleteConversation?: (id: string) => Promise<void>;
  loading: boolean;
  isDeletingConversation?: boolean;
}

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  selectedConversation,
  onSelectConversation,
  onDeleteConversation,
  loading,
  isDeletingConversation = false
}) => {
  const handleDeleteClick = async (e: React.MouseEvent, conversationId: string) => {
    e.stopPropagation(); // Prevent selecting the conversation
    if (onDeleteConversation && window.confirm('Are you sure you want to delete this conversation? This action cannot be undone.')) {
      await onDeleteConversation(conversationId);
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <Card className="text-center p-8">
        <MessageCircle className="h-8 w-8 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600 mb-2">No conversations yet</p>
        <p className="text-sm text-gray-500">Start a new conversation to begin chatting</p>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {conversations.map((conversation) => (
        <Card
          key={conversation.id}
          className={`cursor-pointer transition-all hover:shadow-md ${
            selectedConversation === conversation.id
              ? 'ring-2 ring-[#007bff] bg-[#007bff]/5'
              : 'hover:bg-gray-50'
          }`}
          onClick={() => onSelectConversation(conversation.id)}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium truncate">{conversation.name}</h4>
                  {conversation.is_group && (
                    <Badge variant="outline" className="text-xs">
                      <Users className="h-3 w-3 mr-1" />
                      Group
                    </Badge>
                  )}
                </div>
                
                {conversation.last_message && (
                  <p className="text-sm text-gray-600 truncate mt-1">
                    {conversation.last_message}
                  </p>
                )}
                
                <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                  <Clock className="h-3 w-3" />
                  {new Date(conversation.updated_at).toLocaleDateString()}
                </div>
              </div>

              {/* Conversation Options */}
              <div className="flex items-center gap-1 ml-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={(e) => handleDeleteClick(e, conversation.id)}
                      className="text-red-600 focus:text-red-600"
                      disabled={isDeletingConversation}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Conversation
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ConversationList;
