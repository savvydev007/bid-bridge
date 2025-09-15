
import React from 'react';
import { FileText, Award, Users, Target, PieChart, CheckCircle } from 'lucide-react';
import Animation from './Animation';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FileText className="w-10 h-10 text-bidbridgeHighlight" />,
      title: "Bid Documentation",
      description: "Expert preparation of comprehensive bidding documents tailored to your industry and specific procurement opportunities."
    },
    {
      icon: <Target className="w-10 h-10 text-bidbridgeHighlight" />,
      title: "Opportunity Matching",
      description: "Strategic matching of your business capabilities with relevant procurement opportunities for maximum success potential."
    },
    {
      icon: <PieChart className="w-10 h-10 text-bidbridgeHighlight" />,
      title: "Market Analysis",
      description: "Detailed analysis of market trends, competitor positioning, and procurement patterns to inform your bidding strategy."
    },
    {
      icon: <Award className="w-10 h-10 text-bidbridgeHighlight" />,
      title: "Compliance Assurance",
      description: "Thorough review of all requirements to ensure full compliance with procurement standards and regulations."
    },
    {
      icon: <CheckCircle className="w-10 h-10 text-bidbridgeHighlight" />,
      title: "Quality Control",
      description: "Rigorous quality assurance processes to ensure your bids are professional, compelling, and error-free."
    },
    {
      icon: <Users className="w-10 h-10 text-bidbridgeHighlight" />,
      title: "Team Training",
      description: "Comprehensive training for your team on effective bidding strategies and procurement best practices."
    }
  ];

  return (
    <section id="services" className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="inline-block px-3 py-1 text-sm font-medium text-bidbridgeHighlight bg-bidbridgeHighlight/10 rounded-full mb-4 animate-on-scroll opacity-0">
            Our Services
          </p>
          <h2 className="section-title animate-on-scroll opacity-0" style={{ animationDelay: '100ms' }}>
            How We Help You Win
          </h2>
          <p className="section-subtitle animate-on-scroll opacity-0" style={{ animationDelay: '200ms' }}>
            Comprehensive services to help your business succeed in procurement opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card flex flex-col h-full animate-on-scroll opacity-0"
              style={{ animationDelay: `${300 + index * 100}ms` }}
            >
              <div className="mb-4 p-3 bg-bidbridgeHighlight/10 rounded-full w-fit">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-bidbridgeBlue mb-2">{feature.title}</h3>
              <p className="text-gray-600 flex-grow">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-white rounded-xl shadow-lg p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="inline-block px-3 py-1 text-sm font-medium text-bidbridgeHighlight bg-bidbridgeHighlight/10 rounded-full mb-4 animate-on-scroll opacity-0">
                Our Process
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-bidbridgeNavy mb-4 animate-on-scroll opacity-0" style={{ animationDelay: '100ms' }}>
                Submit with Confidence
              </h3>
              <p className="text-gray-600 mb-6 animate-on-scroll opacity-0" style={{ animationDelay: '200ms' }}>
                Our structured approach ensures that your business is positioned for success at every stage of the procurement process.
              </p>
              
              <div className="space-y-4">
                {[
                  { number: "01", title: "Assessment", description: "We evaluate your business capabilities and target opportunities." },
                  { number: "02", title: "Strategy", description: "We develop a customized bidding strategy for your specific goals." },
                  { number: "03", title: "Preparation", description: "We create compelling bid documents that highlight your strengths." },
                  { number: "04", title: "Submission", description: "We ensure timely and compliant submission of all materials." }
                ].map((step, index) => (
                  <div 
                    key={index} 
                    className="flex gap-4 items-start animate-on-scroll opacity-0" 
                    style={{ animationDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-bidbridgeGold flex items-center justify-center font-bold text-bidbridgeNavy">
                      {step.number}
                    </div>
                    <div>
                      <h4 className="font-bold text-bidbridgeBlue">{step.title}</h4>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-center animate-on-scroll opacity-0" style={{ animationDelay: '600ms' }}>
              <Animation variant="handshake" className="w-64 h-64" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
