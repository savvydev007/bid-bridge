
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Zap, Shield, Users, Search, Target, Database, CheckCircle } from 'lucide-react';

const FeatureSection: React.FC = () => {
  const features = [
    {
      icon: <Search className="h-8 w-8 text-[#007bff]" />,
      title: "SmartSource",
      description: "Quickly search 100s of procurement portals — find verified government bids at your fingertips."
    },
    {
      icon: <Target className="h-8 w-8 text-[#007bff]" />,
      title: "SMARTMatch",
      description: "Instantly analyze bid fit — know if a solicitation matches your business before wasting time."
    },
    {
      icon: <Shield className="h-8 w-8 text-[#007bff]" />,
      title: "RiskShield",
      description: "Prepare for real-world bidding with scenario-based planning and strategic what-if risk simulations."
    },
    {
      icon: <Zap className="h-8 w-8 text-[#007bff]" />,
      title: "BID360",
      description: "Search who's winning bids by keyword, agency, or amount — pulled directly from USASpending.gov."
    },
    {
      icon: <Database className="h-8 w-8 text-[#007bff]" />,
      title: "VendorVault",
      description: "Securely store, organize, and reuse key documents like past proposals and certifications."
    },
    {
      icon: <Users className="h-8 w-8 text-[#007bff]" />,
      title: "CollabHub",
      description: "Use in-app video, chat, and messaging to collaborate live with team and subcontractors."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-[#007bff]" />,
      title: "Task Tracker",
      description: "Assign tasks, set deadlines, and track bid progress — all in one shared workspace."
    },
    {
      icon: <FileText className="h-8 w-8 text-[#007bff]" />,
      title: "TeamSync",
      description: "Manage team roles, subcontractor assignments, and project timelines in one streamlined workflow."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 py-[30px] bg-stone-100">
        {/* Updated blue box without border styling */}
        <div className="max-w-4xl mx-auto bg-[#004aad] shadow-lg overflow-hidden mb-16">
          <div className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Simplify the Bid. Strengthen the Response. </h2>
            <p className="text-lg md:text-xl text-white/90">
              We strip out the clutter so small teams can focus on what actually matters — bidding smarter, faster, and more confidently.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 border border-gray-200 bg-slate-50">
              <CardContent className="p-6">
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-[#f8f9fa] rounded-full">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#004aad] mb-3">
                  {feature.title}
                </h3>
                <p className="text-zinc-950">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
