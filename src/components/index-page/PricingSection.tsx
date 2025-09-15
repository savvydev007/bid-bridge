
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { subscriptionPlans } from '@/data/subscriptionPlans';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const PricingSection: React.FC = () => {
  const navigate = useNavigate();

  const handleViewPricing = () => {
    navigate('/pricing');
    // Scroll to top after navigation
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
  };

  return (
    <section className="pt-0 pb-8">
      <div className="container px-4 mx-auto bg-zinc-50">
        {/* Pricing section with blue background */}
        <div className="rounded-lg border border-blue-100 p-8 mb-8 shadow-sm bg-zinc-100">
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004aad] mb-4">
              Built to Save You Hours. Priced to Save You Thousands.
            </h2>
            <p className="text-lg max-w-3xl mx-auto text-zinc-950">
              Our subscription plans are designed to maximize your ROI while minimizing your investment
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {/* Starter Plan */}
            <div className="p-6 rounded-xl shadow hover:shadow-md transition-all transform hover:-translate-y-1 bg-slate-50">
              <h3 className="text-xl font-bold text-[#004aad] mb-2">StarterBridge</h3>
              <p className="text-gray-900 font-semibold mb-3">Save up to 29 hours and over $2,000/month.</p>
              <p className="mb-4 text-zinc-950">
                Get in, get matched, and get bidding.
              </p>
              <div className="mt-auto">
                <p className="text-[#007bff] font-medium">Start Winning Today!</p>
              </div>
            </div>
            
            {/* Growth Plan */}
            <div className="p-6 rounded-xl shadow hover:shadow-md transition-all transform hover:-translate-y-1 bg-slate-50">
              <h3 className="text-xl font-bold text-[#004aad] mb-2">GrowthBridge</h3>
              <p className="text-gray-900 font-semibold mb-3">Save up to 56 hours and over $4,200/month.</p>
              <p className="mb-4 text-zinc-950">Better data and faster proposals.</p>
              <div className="mt-auto">
                <p className="text-[#007bff] font-medium">Start Growing Today!</p>
              </div>
            </div>
            
            {/* Builder Plan */}
            <div className="p-6 rounded-xl shadow hover:shadow-md transition-all transform hover:-translate-y-1 bg-slate-50">
              <h3 className="text-xl font-bold text-[#004aad] mb-2">BridgeBuilder</h3>
              <p className="text-gray-900 font-semibold mb-3">Save up to 110 hours and over $8,250/month.</p>
              <p className="text-gray-700 mb-4">Built for  bidders with multiple contracts.</p>
              <div className="mt-auto">
                <p className="text-[#007bff] font-medium">Start Building Today!</p>
              </div>
            </div>
            
            {/* Pro Plan */}
            <div className="p-6 rounded-xl shadow hover:shadow-md transition-all transform hover:-translate-y-1 bg-slate-50">
              <h3 className="text-xl font-bold text-[#004aad] mb-2">BIDPro</h3>
              <p className="text-gray-900 font-semibold mb-3">Save up to 218 hours and over $16,000/month.</p>
              <p className="text-gray-700 mb-4">This is full bidder power at scale.</p>
              <div className="mt-auto">
                <p className="text-[#007bff] font-medium">Start Scaling Today!</p>
              </div>
            </div>
          </div>

          {/* View Pricing & Plans button */}
          <div className="flex justify-center">
            <Button onClick={handleViewPricing} className="bg-[#ffd700] hover:bg-[#007bff] hover:text-white font-semibold px-8 py-3 text-lg border-0 text-[#004aad] transition-colors duration-200">
              View Pricing & Plans
            </Button>
          </div>
        </div>
        
        {/* Call-to-action text block */}
        <div className="text-center my-8">
          <p className="text-xl md:text-2xl font-semibold text-[#004aad]">TurboTax-style proposal building with smart tools for bid accuracy, compliance, and polished presentation.</p>
        </div>
        
        {/* ProBrief Builder heading */}
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-[#004aad]">&quot;Respond with precision using the ProBrief Builder.&quot;</h3>
        </div>
        
        {/* ProBrief Builder Images - Fixed layout to prevent overlap */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="w-full">
              <img src="/lovable-uploads/b87be994-4799-4d57-a191-a6d7a138bd90.png" alt="ProBrief Builder - Document Style Selection and Response Wizard Interface" className="w-full h-auto rounded-lg shadow-md" />
            </div>
            <div className="w-full">
              <img src="/lovable-uploads/59c2a014-f757-4323-bb42-213e8d52323b.png" alt="ProBrief Builder - Executive Summary Preview with Professional Styling" className="w-full h-auto rounded-lg shadow-md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
