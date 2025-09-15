
import React from 'react';
import { Brain, MessageCircle, RotateCcw } from 'lucide-react';
import { CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ChatHeaderProps {
  onRefresh: () => void;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ onRefresh }) => {
  return (
    <CardHeader className="pb-3 bg-gradient-to-r from-[#004aad]/5 to-[#007bff]/5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#004aad] rounded-lg">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-lg text-[#004aad] flex items-center gap-2">
              Risk & Bid AI Coach
            </CardTitle>
            <p className="text-sm text-gray-600">Intelligent procurement guidance with semantic reasoning</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            className="bg-white hover:bg-gray-50"
          >
            <RotateCcw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
          <Badge variant="secondary" className="bg-green-100 text-green-700">
            <MessageCircle className="h-3 w-3 mr-1" />
            Online
          </Badge>
        </div>
      </div>
    </CardHeader>
  );
};

export default ChatHeader;
