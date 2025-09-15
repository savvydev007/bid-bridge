
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Bot, LogIn } from 'lucide-react';

interface AuthButtonsProps {
  onAskArnieClick: () => void;
  onDemoClick: () => void; // Keeping parameter to maintain compatibility
}

const AuthButtons: React.FC<AuthButtonsProps> = ({
  onAskArnieClick,
  onDemoClick // Keeping parameter to maintain compatibility
}) => {
  const navigate = useNavigate();
  
  const handleSignIn = () => {
    navigate('/sign-in');
  };
  
  return (
    <>
      <Button variant="outline" onClick={onAskArnieClick} className="flex items-center gap-2 border-[#004aad] bg-[#004aad] text-white">
        <Bot size={16} />
        Ask ARNIE
      </Button>
      <Button variant="outline" onClick={handleSignIn} className="hidden md:flex items-center gap-2 border-[#004aad] bg-[#004aad] text-slate-50">
        <LogIn size={16} />
        Sign In
      </Button>
    </>
  );
};

export default AuthButtons;
