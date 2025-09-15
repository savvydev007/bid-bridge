
// Simple hook that provides Chatling integration
export const useArnieChat = () => {
  const openChat = () => {
    if (window.Chatling) {
      window.Chatling.open();
    }
  };

  const closeChat = () => {
    if (window.Chatling) {
      window.Chatling.close();
    }
  };

  return {
    isChatOpen: false, // Not applicable with Chatling
    openChat,
    closeChat
  };
};
