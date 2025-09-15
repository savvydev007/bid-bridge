import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

const CallToActionSection: React.FC = () => {
  const navigate = useNavigate();
  
  const handleStartFreeTrial = () => {
    navigate('/pricing');
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };
  
  return (
    <section className="py-16 bg-zinc-50">
      <div className="container px-4 mx-auto bg-transparent">
        {/* Video Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#004aad] mb-8 text-center">
            Why BIDBridgeVen is a Game Changer
          </h2>
          
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-lg shadow-lg"
              src="https://www.youtube.com/embed/Xew4THNLymA"
              title="Why BIDBridgeVen is a Game Changer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Existing Ready to Get Started Section */}
        <div className="max-w-4xl mx-auto bg-[#004aad] shadow-lg overflow-hidden">
          <div className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            
            <p className="text-lg md:text-xl mb-8 text-white/90 flex items-center justify-center">
              From searching to submitting — we help you win more, with less effort.
              <Search className="ml-2 h-5 w-5" />
            </p>
            
            <div className="mb-8">
              <Button 
                onClick={handleStartFreeTrial} 
                className="bg-[#ffd700] hover:bg-[#007bff] hover:text-white font-semibold px-12 py-6 text-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-[#004aad]"
              >
                Start Your Free Trial Today
              </Button>
            </div>
            
            <div className="flex justify-center">
              <div className="flex items-center space-x-2 text-lg text-white/80">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>No Contracts. Cancel anytime.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;
