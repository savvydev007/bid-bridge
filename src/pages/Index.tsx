
import React, { useEffect, useState } from 'react';
import Navbar from '@/components/navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import FeatureSection from '@/components/index-page/FeatureSection';
import PricingSection from '@/components/index-page/PricingSection';
import GrowthImage from '@/components/index-page/GrowthImage';
import CallToActionSection from '@/components/index-page/CallToActionSection';
import FAQSection from '@/components/index-page/FAQSection';
import SmartStartSection from '@/components/index-page/SmartStartSection';

const Index = () => {
  const [scrollAnimationSetup, setScrollAnimationSetup] = useState(false);
  
  useEffect(() => {
    document.title = "BIDBridgeVen - Helping Businesses Compete and Win in Procurement";
    if (!scrollAnimationSetup) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slideUp');
          }
        });
      }, {
        threshold: 0.1
      });
      const elements = document.querySelectorAll('.animate-on-scroll');
      elements.forEach(el => observer.observe(el));
      setScrollAnimationSetup(true);
      return () => {
        elements.forEach(el => observer.unobserve(el));
      };
    }
  }, [scrollAnimationSetup]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <SmartStartSection />
      <FeatureSection />
      <PricingSection />
      <GrowthImage />
      <CallToActionSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
