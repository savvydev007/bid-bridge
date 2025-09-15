
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useIsMobile } from '@/hooks/use-mobile';

const PlanFeatures = () => {
  const isMobile = useIsMobile();
  
  const features = [
    {
      title: 'AI-Powered Document Processing',
      description: 'Our advanced AI extracts key information from procurement documents, saving you hours of manual work.',
      icon: '🤖'
    },
    {
      title: 'Multi-Format Support',
      description: 'Upload documents in PDF, Word, Excel, or text formats - our system handles them all seamlessly.',
      icon: '📄'
    },
    {
      title: 'Secure Cloud Storage',
      description: 'All your documents are stored securely in the cloud, accessible whenever you need them.',
      icon: '☁️'
    },
    {
      title: 'Collaborative Workspace',
      description: 'Invite team members to collaborate on bid responses and manage access permissions.',
      icon: '👥'
    },
    {
      title: 'Bid Analytics',
      description: 'Track your success rates and identify opportunities for improvement with detailed analytics.',
      icon: '📊'
    },
    {
      title: 'Compliance Checking',
      description: 'Automatically verify that your responses meet all requirements and compliance criteria.',
      icon: '✅'
    }
  ];

  return (
    <div className="my-8 md:my-12 px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center text-[#004aad] mb-6 md:mb-8">
        Why Choose BIDBridgeVen™?
      </h2>
      
      <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index} className="border border-gray-200 hover:border-[#007bff]/30 transition-all">
            <CardContent className="pt-6">
              <div className="text-2xl md:text-3xl mb-3 md:mb-4">{feature.icon}</div>
              <h3 className="text-base md:text-lg font-semibold text-[#004aad] mb-2">{feature.title}</h3>
              <p className="text-sm md:text-base text-gray-600">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PlanFeatures;
