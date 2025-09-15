
import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/auth';
import { Sparkles, LogIn, Trophy, XCircle } from 'lucide-react';
const Hero = () => {
  const navigate = useNavigate();
  const {
    isAuthenticated
  } = useAuth();
  const handleStartFreeTrial = () => {
    navigate('/pricing');
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };
  return <>
      <section className="pt-36 pb-8 md:pt-52 md:pb-12 px-0 bg-zinc-100 py-0">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-[#004aad]">The Smartest Way to Read and Respond to RFPs</h1>
          
          <p className="text-lg md:text-xl mb-6 max-w-4xl mx-auto text-[#004aad] font-medium">Upload any solicitation — our AI-powered Procurement Management Software reads and simplifies complex RFPs, RFIs, RFQs, even SBIR grants instantly. But that's not all... </p>
          
          {/* Get started now text */}
          <div className="mb-6">
            <p className="text-xl md:text-2xl font-semibold text-[#004aad] bg-gradient-to-r from-[#004aad] to-[#007bff] bg-clip-text text-transparent animate-pulse mb-2">Get started now — simplify your next bid in minutes.</p>
          </div>
          
          {/* Start Free Trial button instead of Ask ARNIE */}
          <div className="mb-12">
            <Button onClick={handleStartFreeTrial} className="bg-[#ffd700] hover:bg-[#007bff] hover:text-white py-3 px-6 text-lg flex items-center mx-auto font-semibold transition-colors duration-200 text-[#004aad]">
              <Sparkles className="mr-2 h-5 w-5" />
              Start Free Trial
            </Button>
          </div>
          
          {/* Replace with the new Goal Action Plan Interface image */}
          <div className="mx-auto max-w-4xl mb-8">
            <img src="/lovable-uploads/b4dd3b51-a795-42ea-a812-588245a7931e.png" alt="Goal Action Plan Interface" className="w-full h-auto rounded-lg shadow-lg border border-gray-200 bg-transparent" />
          </div>
          
          {/* Dynamic call-to-action text - split into two lines */}
          <div className="mb-6">
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#004aad] bg-gradient-to-r from-[#004aad] to-[#007bff] bg-clip-text text-transparent animate-pulse">"Everything you need to compete!</p>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-[#004aad] bg-gradient-to-r from-[#004aad] to-[#007bff] bg-clip-text text-transparent animate-pulse mt-2">Tools. Tech. Strategy."</p>
          </div>
          
          <div className="bg-white p-6 shadow-md max-w-3xl mx-auto mb-8 border-l-4 border-[#007bff]">
            <h2 className="text-xl font-semibold mb-3 text-[#004aad] md:text-4xl">Compete with confidence!</h2>
            <p className="text-base mb-3 md:text-lg text-zinc-950">Our software combines powerful automation with human-centered control. No more confusion. Just compliance, clarity, and better bids.</p>
            <p className="text-base md:text-lg font-medium text-[#004aad]">Built for Small Businesses and Government Bidders.</p>
          </div>
          
          {!isAuthenticated && <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
              <Button onClick={handleStartFreeTrial} className="bg-[#ffd700] hover:bg-[#007bff] hover:text-white font-semibold px-6 py-6 flex items-center justify-center text-lg border-0 transition-colors duration-200 text-[#004aad]">
                <Sparkles className="mr-2 h-5 w-5" /> 
                Start Free Trial
              </Button>
              
              <Button variant="outline" onClick={() => navigate('/sign-in')} className="border-[#007bff] hover:bg-[#007bff]/10 font-semibold px-6 py-6 flex items-center justify-center text-lg text-zinc-950">
                <LogIn className="mr-2 h-5 w-5" /> 
                Sign In
              </Button>
            </div>}
          
          {isAuthenticated && <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
              <Button className="bg-[#ffd700] text-[#004aad] hover:bg-[#007bff] hover:text-white text-lg px-8 py-6 border-0 transition-colors duration-200" onClick={() => navigate('/dashboard')}>
                Go to Dashboard
              </Button>
            </div>}
          
          <p className="mb-8 text-lg text-zinc-950">No Contracts. Cancel anytime.</p>
          
          {/* BID Outcome Tracker Section */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#004aad] mb-4">BID Outcome Tracker</h2>
            <p className="text-lg md:text-xl text-zinc-950 mb-6 max-w-4xl mx-auto">Track every submission, win, and loss in one place — and turn bid outcomes into strategic insight you can act on.</p>
            
            <div className="mx-auto max-w-5xl">
              <img src="/lovable-uploads/0b341baa-aead-4b64-86b8-2ae22cebafcd.png" alt="BID Outcome Tracker" className="w-full h-auto rounded-lg shadow-lg border border-gray-200 bg-transparent object-scale-down" />
            </div>
          </div>
        </div>
      </section>
    </>;
};
export default Hero;
