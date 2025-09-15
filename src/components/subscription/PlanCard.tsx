
import React from "react";

interface Plan {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  featured?: boolean;
  subtitle?: string;
  uploads?: string;
  users?: number | string;
  popular?: boolean;
}

interface PlanCardProps {
  plan: Plan;
  onSelectPlan: (planId: string) => void;
  onContactSales?: () => void;
  isSelected: boolean;
}

const PlanCard = ({
  plan,
  onSelectPlan,
  onContactSales,
  isSelected,
}: PlanCardProps) => {
  const handleSelect = () => {
    onSelectPlan(plan.id);
  };

  const handleContactSales = (e: React.MouseEvent) => {
    e.preventDefault();
    onContactSales && onContactSales();
  };

  const formattedPrice = typeof plan.price === 'number' 
    ? `$${plan.price.toFixed(2)}` 
    : `$${plan.price}`;

  const formattedOriginalPrice = plan.originalPrice && typeof plan.originalPrice === 'number' 
    ? `$${plan.originalPrice.toFixed(2)}`
    : plan.originalPrice ? `$${plan.originalPrice}` : null;

  return (
    <div
      className={`rounded-xl border overflow-hidden transition-all duration-300 flex flex-col h-full ${
        isSelected
          ? "border-2 border-[#007bff] transform scale-105 shadow-lg"
          : "border-gray-200 shadow-sm hover:shadow-md"
      } ${plan.featured || plan.popular ? "border-[#ffd700]" : ""}`}
    >
      {(plan.featured || plan.popular) && (
        <div className="bg-[#ffd700] text-[#004aad] text-center text-sm font-semibold py-1.5">
          Most Popular
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-bold text-xl text-[#004aad] mb-2">{plan.name}</h3>
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">{plan.description}</p>

        <div className="mt-4 mb-6">
          <span className="text-3xl font-bold">{formattedPrice}</span>
          <span className="text-gray-500">/mo</span>
          {formattedOriginalPrice && formattedOriginalPrice !== formattedPrice && (
            <span className="ml-2 line-through text-gray-400">
              {formattedOriginalPrice}/mo
            </span>
          )}
        </div>

        <div className="mt-6 flex-grow">
          <h4 className="font-semibold text-[#004aad] mb-2">
            Plan Includes:
          </h4>
          <ul className="space-y-2">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          {plan.id === "contact" || plan.id === "enterprise" ? (
            <button
              onClick={handleContactSales}
              className="w-full bg-white text-[#004aad] border border-[#004aad] hover:bg-[#007bff]/10 py-2 px-4 rounded transition-colors font-medium"
            >
              Contact Sales
            </button>
          ) : (
            <button
              onClick={handleSelect}
              className={`w-full py-2 px-4 rounded transition-colors font-medium ${
                isSelected
                  ? "bg-[#007bff] text-white"
                  : "bg-[#ffd700] text-[#004aad] hover:bg-[#007bff]/10 border-0"
              }`}
            >
              Start 3-day Free Trial
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlanCard;
