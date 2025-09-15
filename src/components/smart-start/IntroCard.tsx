import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
interface IntroCardProps {
  onStart: () => void;
}
const IntroCard: React.FC<IntroCardProps> = ({
  onStart
}) => {
  return <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-[#004aad] mb-4">"Let’s do this—click the button below to start!"</h3>
        <p className="text-lg leading-relaxed text-zinc-950">Answer 20 strategic questions to evaluate your government contracting readiness. Get instant feedback and targeted recommendations to improve your chances of winning contracts.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="text-center">
          <div className="rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 bg-amber-300">
            <CheckCircle className="h-8 w-8 text-[#007bff]" />
          </div>
          <h4 className="font-semibold text-[#004aad] mb-2">20 Questions</h4>
          <p className="text-sm text-zinc-950">Strategic assessment covering key readiness areas</p>
        </div>

        <div className="text-center">
          <div className="rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 bg-amber-300">
            <CheckCircle className="h-8 w-8 text-[#007bff]" />
          </div>
          <h4 className="font-semibold text-[#004aad] mb-2">5 Minutes</h4>
          <p className="text-sm text-zinc-950">Quick assessment that fits your schedule</p>
        </div>

        <div className="text-center">
          <div className="rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 bg-amber-300">
            <CheckCircle className="h-8 w-8 text-[#007bff]" />
          </div>
          <h4 className="font-semibold text-[#004aad] mb-2">Instant Results</h4>
          <p className="text-sm text-zinc-950">Immediate feedback with actionable recommendations</p>
        </div>
      </div>

      <div className="text-center">
        <Button onClick={onStart} className="bg-[#007bff] hover:bg-[#ffd700] hover:text-[#004aad] text-white font-semibold px-8 py-3 text-lg rounded-lg transition-colors duration-200">
          Start Assessment
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>;
};
export default IntroCard;