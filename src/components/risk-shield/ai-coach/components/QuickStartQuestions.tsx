import React from 'react';
import { Button } from '@/components/ui/button';
import { TrendingUp, Shield, Users, DollarSign, Target, CheckCircle } from 'lucide-react';
interface QuickStartQuestionsProps {
  onQuestionClick: (question: string) => void;
}
const QuickStartQuestions: React.FC<QuickStartQuestionsProps> = ({
  onQuestionClick
}) => {
  const expertQuestions = [{
    icon: DollarSign,
    category: "Pricing Strategy",
    question: "What are the biggest pricing mistakes that disqualify bids?",
    color: "text-green-600"
  }, {
    icon: Shield,
    category: "Compliance",
    question: "What FAR clauses trip up most contractors?",
    color: "text-red-600"
  }, {
    icon: Target,
    category: "Bid Strategy",
    question: "How do I optimize my proposal for government evaluators?",
    color: "text-blue-600"
  }, {
    icon: Users,
    category: "Team Management",
    question: "What's the best team structure for government proposals?",
    color: "text-purple-600"
  }, {
    icon: CheckCircle,
    category: "Post-Award",
    question: "What should I do immediately after winning a contract?",
    color: "text-emerald-600"
  }, {
    icon: TrendingUp,
    category: "Market Intelligence",
    question: "How do I research and position against competitors?",
    color: "text-orange-600"
  }];
  return <div className="bg-sky-50 py-[10px]">
      <h3 className="text-sm font-semibold mb-3 text-red-600">Expert Guidance - Ask About:</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {expertQuestions.map((item, index) => {
        const IconComponent = item.icon;
        return <Button key={index} variant="ghost" className="h-auto p-3 justify-start text-left hover:bg-white hover:shadow-sm transition-all duration-200" onClick={() => onQuestionClick(item.question)}>
              <div className="flex items-start gap-3 w-full">
                <IconComponent className={`h-4 w-4 mt-0.5 flex-shrink-0 ${item.color}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                    {item.category}
                  </div>
                  <div className="text-sm text-gray-900 leading-relaxed">
                    {item.question}
                  </div>
                </div>
              </div>
            </Button>;
      })}
      </div>
      <div className="mt-3 text-xs text-gray-500 text-center">
        💡 These questions will get you immediate, actionable answers from our AI expert
      </div>
    </div>;
};
export default QuickStartQuestions;