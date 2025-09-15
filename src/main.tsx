
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Add TypeScript interface for Chatling global object
declare global {
  interface Window {
    chtlConfig?: {
      chatbotId: string
    };
    Chatling?: {
      open: () => void;
      close: () => void;
    }
  }
}

createRoot(document.getElementById("root")!).render(<App />);
