import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from 'lucide-react';
const FAQSection = () => {
  const faqData = [{
    category: "General Questions",
    questions: [{
      question: "What is BIDBridgeVen™?",
      answer: "BIDBridgeVen™ is a SaaS platform that simplifies how small businesses navigate, respond to, and manage government bids (RFPs, RFQs, RFIs and SBIR grants). It streamlines the entire bid process using automation, guided workflows, and built-in tools for proposal generation and compliance."
    }, {
      question: "How does BIDBridgeVen™ work?",
      answer: "Users upload a bid or grant document, and BIDBridgeVen™ automatically extracts key information, builds a structured action plan, and walks you through creating a compliant, compelling response—step by step."
    }, {
      question: "Who is BIDBridgeVen™ built for?",
      answer: "BIDBridgeVen™ is designed specifically for small to mid-sized businesses pursuing government contracts at the federal, state, or local level. It's also useful for consultants, grant writers, and procurement teams."
    }, {
      question: "How do I get started with BIDBridgeVen™?",
      answer: "Just create an account on our website. You can start with a free trial or choose a plan based on your business size and number of bids."
    }, {
      question: "What are the main benefits of using BIDBridgeVen™?",
      answer: <ul className="list-disc pl-6 space-y-1">
              <li>Simplifies complex RFPs into guided workflows</li>
              <li>Saves time with automated document analysis</li>
              <li>Improves bid quality and compliance</li>
              <li>Tracks deadlines and submission readiness</li>
              <li>Centralizes your proposal documents and team collaboration</li>
            </ul>
    }, {
      question: "Is there a free trial available?",
      answer: "Yes, you can explore key features and test how BIDBridgeVen™ works for your business before upgrading."
    }]
  }, {
    category: "Technical Questions",
    questions: [{
      question: "Do I need to install anything to use BIDBridgeVen™?",
      answer: "No installation is required. BIDBridgeVen™ is 100% cloud-based and works in your web browser."
    }, {
      question: "Can I use BIDBridgeVen™ on my phone or tablet?",
      answer: "Yes, but limited. Your best experience is via PC or laptop. BIDBridgeVen™ is mobile-responsive and accessible via any device with internet access."
    }, {
      question: "Is my data secure on BIDBridgeVen™?",
      answer: "Yes. We use industry-standard encryption and secure cloud storage to protect your documents and company information."
    }, {
      question: "What happens to my data if I cancel my subscription?",
      answer: "Your data will be stored securely for a limited time after cancellation. You can download it or request deletion."
    }, {
      question: "What if I run into technical issues?",
      answer: "You can reach out to our support team via ARNIE, use our help articles, or access in-app chat during business hours."
    }]
  }, {
    category: "Pricing and Billing",
    questions: [{
      question: "What plans does BIDBridgeVen™ offer?",
      answer: "We offer flexible monthly and annual plans based on features, number of admins and users, as well as how many bids you need to process."
    }, {
      question: "How do I manage or upgrade my subscription?",
      answer: "Log in to your account and navigate to your billing dashboard to update plans, billing info, or cancel."
    }, {
      question: "What payment methods are accepted?",
      answer: "We accept major credit/debit cards and offer invoicing for annual enterprise plans."
    }, {
      question: "Can I cancel anytime?",
      answer: "Yes, subscriptions can be canceled at any time, and you won't be billed for the next cycle."
    }, {
      question: "Do you offer refunds?",
      answer: "Refunds are available for new users within the first 7 days of signup. See our refund policy for details."
    }]
  }, {
    category: "Other Important Information",
    questions: [{
      question: "How can I reach customer support?",
      answer: "You can contact us via email, in-app chat, or through the support form on our website."
    }, {
      question: "Can I provide feedback or feature requests?",
      answer: "Absolutely. We value user feedback—just click \"Submit Feedback\" inside the app."
    }, {
      question: "Where can I read your privacy policy?",
      answer: "You'll find our full privacy policy at the bottom of our website."
    }]
  }];
  return <section className="bg-zinc-100 py-0">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <HelpCircle className="h-16 w-16 text-[#004aad]" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#004aad] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">BIDBridgeVen™ replaces overwhelm with structure — giving small businesses the tools they need to navigate bids, manage requirements, and submit competitive proposals. It's automation that works with you, not around you.</p>
        </div>

        <div className="space-y-8">
          {faqData.map((category, categoryIndex) => <div key={categoryIndex} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-[#004aad] mb-4 pb-2">
                {category.category}
              </h3>
              
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((item, index) => <AccordionItem key={index} value={`${categoryIndex}-${index}`} className="border-b border-gray-200">
                    <AccordionTrigger className="text-left font-medium text-[#004aad] hover:text-[#007bff] py-4">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700 pb-4 text-base text-left">
                      {typeof item.answer === 'string' ? item.answer : item.answer}
                    </AccordionContent>
                  </AccordionItem>)}
              </Accordion>
            </div>)}
        </div>
      </div>
    </section>;
};
export default FAQSection;