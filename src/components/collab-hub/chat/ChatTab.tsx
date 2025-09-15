
import React, { useState } from 'react';
import { MessageSquare, Send, Smile, Paperclip } from 'lucide-react';

const ChatTab: React.FC = () => {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#004aad] flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            Team Chat
          </h2>
          <p className="text-gray-600 mt-1">Communicate with your team in real-time</p>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-white border border-gray-200 rounded-lg h-96 flex flex-col">
        {/* Chat Messages Area */}
        <div className="flex-1 p-4 overflow-y-auto">
          <div className="text-center py-8">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Team Chat - Coming Soon!</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Real-time team chat functionality is currently under development. Soon you'll be able to communicate with your team members instantly.
            </p>
          </div>
        </div>

        {/* Message Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100" disabled>
              <Paperclip className="h-4 w-4" />
            </button>
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Type a message... (Coming Soon)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#007bff] focus:border-transparent"
                disabled
              />
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100" disabled>
              <Smile className="h-4 w-4" />
            </button>
            <button className="p-2 bg-[#007bff] text-white rounded-md hover:bg-[#007bff]/90" disabled>
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatTab;
