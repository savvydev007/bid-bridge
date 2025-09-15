import React from 'react';
import { Wrench, Users, TrendingUp, Lightbulb, Target, CheckCircle, ArrowRight, Calendar, Search, Upload, FileText, Users2, MessageSquare, BarChart3, Shield, Database, Building2, Briefcase, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/navbar';
import Footer from '@/components/Footer';

const ProductsServicesPage = () => {
  const navigate = useNavigate();

  const coreCapabilities = [{
    name: "SMARTStart",
    description: "Assess your bid readiness with precision and identify areas for improvement"
  }, {
    name: "SMARTMatch",
    description: "Use AI-powered matching to discover RFPs, RFQs, and SBIR/STTR grant opportunities aligned to your profile"
  }, {
    name: "BIDNavigator",
    description: "Instantly extract critical details from uploaded solicitations, including deadlines, scope, and evaluation criteria"
  }, {
    name: "ProBrief Builder",
    description: "Auto-generate polished, compliant proposals using stored responses, past performance, and business data"
  }, {
    name: "RiskShield",
    description: "Evaluate red flags, analyze compliance risks, and develop risk-aware strategies before submission"
  }, {
    name: "BID360",
    description: "Tap into awarded contracts, agency patterns, and competitive insights to sharpen your edge"
  }, {
    name: "Vendor Vault",
    description: "Securely store business licenses, compliance forms, past submissions, and reusable content"
  }, {
    name: "TeamSync",
    description: "Keep your team organized with bios, certifications, collaboration records, and performance tracking"
  }, {
    name: "ProjectSync",
    description: "Organize bids by agency, contract type, or internal initiative with full tracking and labels"
  }, {
    name: "Task Tracker",
    description: "Assign responsibilities and monitor progress across bid timelines and team members"
  }, {
    name: "CollabHub",
    description: "Chat, video conference, and schedule meetings right inside your bid workspace"
  }, {
    name: "Interactive Dashboard",
    description: "Visualize your bid pipeline, proposal status, and approaching deadlines in one glance"
  }, {
    name: "SmartSource",
    description: "Find awarded government contracts by competitor, industry, or agency to identify trends and opportunities"
  }];
  const realWorldBenefits = [{
    icon: Search,
    title: "Discover & Evaluate Opportunities",
    description: "Discover and evaluate matching RFPs, federal contracts, and government bids using automated, intelligent filtering"
  }, {
    icon: Upload,
    title: "Smart Document Analysis",
    description: "Upload any solicitation or SBIR grant and receive a fully summarized, structured breakdown of what matters most"
  }, {
    icon: FileText,
    title: "Guided Proposal Creation",
    description: "Draft full proposals using guided workflows built for procurement, vendor management, and supply chain solutions"
  }, {
    icon: Users2,
    title: "Team Collaboration",
    description: "Assign tasks, manage deadlines, and track deliverables with centralized collaboration tools"
  }, {
    icon: Database,
    title: "Secure Document Storage",
    description: "Store, organize, and access past responses, documents, licenses, and attachments in a secure cloud vault"
  }, {
    icon: MessageSquare,
    title: "Built-in Communication",
    description: "Engage your full team with built-in messaging, scheduling, and proposal task alignment"
  }, {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Visualize your full proposal pipeline, track analytics, and improve win rates with data-backed insights"
  }, {
    icon: Shield,
    title: "Competitive Advantage",
    description: "Compete confidently for government contracts, construction RFPs, global supply chain bids, and department of defense opportunities"
  }];
  const whoWeServe = [{
    icon: TrendingUp,
    title: "Small and Growing Businesses",
    description: "Ready to expand into new markets and pursue government contracting opportunities",
    highlight: "Growth-focused"
  }, {
    icon: Building2,
    title: "Mid-sized and Large Firms",
    description: "Looking to streamline their procurement pipeline and increase win rates",
    highlight: "Scale-ready"
  }, {
    icon: Briefcase,
    title: "Consultants, Technical Firms & Service Providers",
    description: "Navigating complex bids and seeking competitive advantages",
    highlight: "Expert-level"
  }, {
    icon: Rocket,
    title: "Entrepreneurs and Newcomers",
    description: "Who want a smart, simple way to break into public sector work",
    highlight: "Innovation-driven"
  }];
  const targetAudience = ["Small and growing businesses ready to expand into new markets", "Mid-sized and large firms looking to streamline their procurement pipeline", "Consultants, technical firms, and service providers navigating complex bids", "Entrepreneurs and newcomers who want a smart, simple way to break into public sector work"];
  const differentiators = ["Understand and meet complex compliance requirements", "Identify the right contracting opportunities for your business", "Automate and accelerate your proposal creation process", "Collaborate with your team across bids and deadlines", "Analyze competitors, trends, and agency patterns"];
  return <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-2xl mb-6">
              <Wrench className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#004aad] mb-4">
              Products & Services
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive suite of AI-powered tools designed to help you win government contracts with confidence.
            </p>
          </div>

          {/* Who Is BIDBridgeVen For Section - Revamped */}
          <Card className="p-8 mb-12 border border-gray-100 shadow-sm">
            <div className="text-center mb-8">
              <h2 className="font-bold text-[#004aad] mb-4 text-2xl">Who Is BIDBridgeVen™ For?</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                BIDBridgeVen™ was built with one mission in mind: to level the playing field for businesses that want to compete — and win — in the public sector.
              </p>
            </div>
            
            {/* Visual Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {whoWeServe.map((segment, index) => {
              const IconComponent = segment.icon;
              return <div key={index} className="group">
                    <Card className="p-6 h-full bg-white border border-gray-200 hover:border-[#FFD700] transition-all duration-300 hover:shadow-lg text-center">
                      <div className="flex flex-col items-center space-y-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#004aad] to-[#007bff] rounded-xl group-hover:from-[#FFD700] group-hover:to-[#FFA500] transition-all duration-300">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <div className="inline-block px-3 py-1 bg-[#FFD700] text-[#004aad] text-xs font-semibold rounded-full mb-2">
                            {segment.highlight}
                          </div>
                          <h3 className="text-lg font-bold text-[#004aad] mb-2 group-hover:text-[#007bff] transition-colors duration-300">
                            {segment.title}
                          </h3>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {segment.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>;
            })}
            </div>

            {/* Central Message */}
            <div className="text-center bg-gradient-to-r from-[#004aad]/5 to-[#007bff]/5 rounded-2xl p-8 mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#004aad] to-[#007bff] rounded-xl mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#004aad] mb-4">From Construction to Consulting, Logistics to Legal</h3>
              <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
                BIDBridgeVen™ empowers you to respond to public sector opportunities — including federal, state, local, and education (FSLED) bids — with speed, clarity, and compliance. Whether you're deciphering your first Request for Proposal (RFP) or managing a team across multiple contracting projects, our platform simplifies every step of the procurement and proposal process.
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-xl font-semibold text-[#004aad]">
                Focus on what matters: winning the work.
              </p>
            </div>
          </Card>

          {/* Built for the Procurement Lifecycle Section */}
          <Card className="p-8 mb-12 border border-gray-100 shadow-sm">
            <div className="flex items-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-xl mr-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-bold text-[#004aad] text-2xl">Built for the Procurement Lifecycle</h2>
            </div>
            
            <p className="mb-6 leading-relaxed font-normal text-zinc-950 text-left">
              BIDBridgeVen™ is purposefully designed to support every stage of the government contracting journey — from discovery to submission and beyond. Whether you're working through managing supplier networks, or building your next proposal, we've got the tools you need.
            </p>
            
            <h3 className="text-xl font-semibold text-[#004aad] mb-4">With BIDBridgeVen™, you can confidently support:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-[#FFD700] mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-zinc-950 text-left">Small businesses looking to bid on government contracts with clarity and confidence</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-[#FFD700] mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-zinc-950 text-left">Consultants managing high volumes of RFPs, RFQs, and SBIR submissions</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-[#FFD700] mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-zinc-950 text-left">Teams tracking milestones across project management, operations, and supply chain strategies</span>
              </li>
            </ul>
            
            <p className="leading-relaxed text-zinc-950 text-left">
              From federal contract awards to local government quotes, from SBIR grant bids to department of defense opportunities — BIDBridgeVen™ adapts to your workflow and scales with your ambition.
            </p>
          </Card>

          {/* What Makes BIDBridgeVen Different Section */}
          <Card className="p-8 mb-12 border border-gray-100 shadow-sm">
            <div className="flex items-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-xl mr-4">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-bold text-[#004aad] text-2xl">What Makes BIDBridgeVen™ Different?</h2>
            </div>
            
            <p className="mb-6 leading-relaxed text-zinc-950 text-left">
              Unlike generic CRMs or outdated procurement systems, BIDBridgeVen™ was purpose-built for the government contracting lifecycle. Our platform helps you:
            </p>
            
            <ul className="space-y-3 mb-6">
              {differentiators.map((item, index) => <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#FFD700] mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-zinc-950">{item}</span>
                </li>)}
            </ul>
            
            <p className="leading-relaxed text-zinc-950 text-left">
              Everything is centralized, searchable, and tailored to your industry — whether you're focused on supply chain management, RFP responses, vendor coordination, or government procurement.
            </p>
          </Card>

          {/* What Does BIDBridgeVen Do Section */}
          <Card className="p-8 mb-12 border border-gray-100 shadow-sm">
            <div className="flex items-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-xl mr-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-bold text-[#004aad] text-2xl">What Does BIDBridgeVen™ Do?</h2>
            </div>
            
            <p className="mb-8 leading-relaxed text-zinc-950 text-left">
              Navigating the world of government contracting can feel overwhelming — from deciphering dense RFPs to managing internal teams and compliance documents. BIDBridgeVen™ eliminates the guesswork with a powerful suite of tools designed to streamline every step of the procurement process.
            </p>
            
            <p className="mb-8 leading-relaxed text-zinc-950 text-left">
              Whether you're pursuing your first government contract or managing dozens of proposals across multiple agencies, BIDBridgeVen™ gives you a smarter, faster way to respond, collaborate, and win.
            </p>

            <h3 className="font-bold text-[#004aad] mb-6 text-2xl">⚙️ Core Capabilities</h3>
            
            {/* Three Column Grid Layout for Core Capabilities */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {coreCapabilities.map((capability, index) => <div key={index} className="group">
                  <Card className="p-6 h-full bg-white border border-gray-200 hover:border-[#FFD700] transition-all duration-300 hover:shadow-lg">
                    <div className="flex flex-col space-y-3">
                      <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#004aad] to-[#007bff] rounded-lg group-hover:from-[#FFD700] group-hover:to-[#FFA500] transition-all duration-300">
                        <span className="text-white font-bold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-[#004aad] mb-2 group-hover:text-[#007bff] transition-colors duration-300">
                          {capability.name}
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {capability.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>)}
            </div>

            <h3 className="font-bold text-[#004aad] mb-6 text-2xl">🔍 Real-World Impact</h3>
            <p className="text-gray-700 mb-8 leading-relaxed">With BIDBridgeVen™, you can:</p>
            
            {/* Dynamic Grid Layout for Real-World Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {realWorldBenefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return <div key={index} className="group">
                    <Card className="p-6 h-full bg-white border border-gray-200 hover:border-[#FFD700] transition-all duration-300 hover:shadow-lg">
                      <div className="flex flex-col items-start space-y-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#004aad] to-[#007bff] rounded-xl group-hover:from-[#FFD700] group-hover:to-[#FFA500] transition-all duration-300">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-[#004aad] mb-2 group-hover:text-[#007bff] transition-colors duration-300">
                            {benefit.title}
                          </h4>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>;
            })}
            </div>
          </Card>

          {/* Call to Action Section */}
          <Card className="p-8 bg-gradient-to-br from-[#004aad] to-[#007bff] text-white text-center">
            <h2 className="text-3xl font-bold mb-4">✅ Ready to simplify how you pursue contracts?</h2>
            <p className="text-lg mb-6 opacity-90">
              BIDBridgeVen™ helps you stop chasing and start winning. Let us take the complexity out of public sector procurement, so you can focus on results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <Button 
                className="bg-[#FFD700] hover:bg-[#FFA500] text-[#004aad] font-semibold px-8 py-3"
                onClick={() => navigate('/pricing')}
              >
                Start My Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-[#004aad] px-8 py-3"
                onClick={() => window.open('https://calendly.com/smajek-ctcglobalsolutions', '_blank')}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule a Demo
              </Button>
            </div>
            
            <h3 className="text-2xl font-bold mb-4">🚀 Take the Next Step</h3>
            <p className="text-lg opacity-90">
              If you're serious about winning more contracts and eliminating the confusion that comes with public sector bidding, it's time to upgrade the way you compete.
            </p>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>;
};

export default ProductsServicesPage;
