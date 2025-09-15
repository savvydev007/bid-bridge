
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useIsMobile } from '@/hooks/use-mobile';

const SubscriptionFAQ = () => {
  const isMobile = useIsMobile();
  
  const faqItems = [
    {
      question: "What happens when my free trial ends?",
      answer: "After your 7-day free trial ends, your credit card will be automatically charged for the plan you selected. You can cancel anytime before the end of the trial period to avoid being charged."
    },
    {
      question: "Can I upgrade or downgrade my plan later?",
      answer: "Yes, you can upgrade or downgrade your subscription plan at any time. Changes to your plan will take effect immediately, and your billing will be prorated accordingly."
    },
    {
      question: "What types of documents does BIDBridgeVen support?",
      answer: "BIDBridgeVen supports a wide range of procurement documents, including RFPs, RFQs, RFIs, DDQs, SOWs, STTR & SBIR grants, and more. Our AI can extract information from documents in PDF, Word, Excel, and text formats."
    },
    {
      question: "How does the upload limit work?",
      answer: "The upload limit refers to the number of new procurement documents you can upload per month. Each document counts as one upload regardless of size. The limit resets at the beginning of each billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards including Visa, Mastercard, American Express, and Discover. For Enterprise plans, we can also accommodate invoicing options."
    },
    {
      question: "What is your refund policy?",
      answer: "We offer a 30-day money-back guarantee for all plans. If you're not satisfied with our service within 30 days of purchase, contact our support team for a full refund."
    },
    {
      question: "How do I get support?",
      answer: "All plans include access to our support team. Depending on your plan, you'll have access to standard support, priority support, or a dedicated account manager. You can reach us through the help center, email, or in-app chat."
    }
  ];

  return (
    <div className="my-8 md:my-12 px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center text-[#004aad] mb-6 md:mb-8">
        Frequently Asked Questions
      </h2>
      
      <Accordion type="single" collapsible className="max-w-3xl mx-auto">
        {faqItems.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left font-medium text-[#004aad] text-sm md:text-base px-2">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-gray-600 text-sm md:text-base px-2">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default SubscriptionFAQ;
