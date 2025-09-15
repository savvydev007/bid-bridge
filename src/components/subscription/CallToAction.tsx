
import React from 'react';
import { Button } from '@/components/ui/button';
import { LogIn, MousePointerClick } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

interface CallToActionProps {
  onStartTrial: () => void;
}

const CallToAction = ({
  onStartTrial
}: {
  onStartTrial: () => void;
}) => {
  const handleStartTrial = () => {
    // Scroll to top of page
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Execute the original onStartTrial function
    onStartTrial();
  };

  return <div className="bg-gradient-to-br from-blue-50 to-gray-100 rounded-xl p-8 my-16 text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#004aad]">
        Ready to Transform Your RFP Response Process?
      </h2>
      
      <p className="text-lg mb-8 max-w-3xl mx-auto text-zinc-950">
        Start your 3-day free trial today. Get instant access to all platform features, with no commitment.
        Cancel anytime before your trial ends with no charge.
      </p>
      
      <button onClick={handleStartTrial} className="bg-[#ffd700] text-[#004aad] hover:bg-[#007bff] hover:text-white font-semibold px-8 py-4 rounded-md text-lg border-0 transition-colors duration-200">
        Start 3-Day Free Trial
      </button>
      
      <p className="mt-4 text-sm text-zinc-950">No contracts. Cancel Anytime. </p>
    </div>;
};

export default CallToAction;
