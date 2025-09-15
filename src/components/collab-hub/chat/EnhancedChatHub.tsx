
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, MessageSquare, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import NewChatDialog from './NewChatDialog';
import ConversationList from './ConversationList';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { useChatData } from '@/hooks/chat/useChatData';

const EnhancedChatHub: React.FC = () => {
  const [showNewChatDialog, setShowNewChatDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const {
    conversations,
    conversationsLoading,
    messages,
    messagesLoading,
    selectedConversation,
    setSelectedConversation,
    sendMessage,
    isSendingMessage,
    createConversation,
    isCreatingConversation,
    deleteConversation,
    isDeletingConversation
  } = useChatData();

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedConversationData = conversations.find(c => c.id === selectedConversation);

  const handleSendMessage = async (content: string) => {
    if (!selectedConversation) return;
    await sendMessage({ content, conversationId: selectedConversation });
  };

  const handleCreateChat = async (type: 'direct' | 'group', participantIds: string[], name?: string) => {
    await createConversation(type, participantIds, name);
  };

  const handleDeleteConversation = async (conversationId: string) => {
    await deleteConversation(conversationId);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
      {/* Conversations Sidebar */}
      <div className="lg:col-span-1">
        <Card className="h-full flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-[#007bff]" />
                Conversations
              </CardTitle>
              <Button
                onClick={() => setShowNewChatDialog(true)}
                size="sm"
                className="bg-[#007bff] hover:bg-[#0056b3]"
                disabled={isCreatingConversation}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          
          <CardContent className="flex-1 overflow-y-auto">
            <ConversationList
              conversations={filteredConversations}
              selectedConversation={selectedConversation}
              onSelectConversation={setSelectedConversation}
              onDeleteConversation={handleDeleteConversation}
              loading={conversationsLoading}
              isDeletingConversation={isDeletingConversation}
            />
          </CardContent>
        </Card>
      </div>

      {/* Chat Area */}
      <div className="lg:col-span-2">
        <Card className="h-full flex flex-col">
          {selectedConversation ? (
            <>
              <CardHeader className="pb-3 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CardTitle>{selectedConversationData?.name}</CardTitle>
                    {selectedConversationData?.is_group && (
                      <Badge variant="outline" className="text-xs">Group</Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              <MessageList messages={messages} loading={messagesLoading} />
              
              <MessageInput 
                onSendMessage={handleSendMessage}
                disabled={isSendingMessage}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select a conversation
                </h3>
                <p className="text-gray-600 mb-4">
                  Choose a conversation from the sidebar to start chatting
                </p>
                <Button
                  onClick={() => setShowNewChatDialog(true)}
                  className="bg-[#007bff] hover:bg-[#0056b3]"
                  disabled={isCreatingConversation}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Start New Chat
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      <NewChatDialog
        isOpen={showNewChatDialog}
        onClose={() => setShowNewChatDialog(false)}
        onCreateChat={handleCreateChat}
      />
    </div>
  );
};

export default EnhancedChatHub;
