
import React from 'react';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

// Loss reason options for multi-select
const lossReasons = [
  { id: 'pricing', label: 'Pricing' },
  { id: 'experience', label: 'Experience' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'technical', label: 'Technical' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'staffing', label: 'Staffing' },
  { id: 'other', label: 'Other' }
];

interface LossReasonSelectorProps {
  reasonsForLoss: string[];
  toggleLossReason: (reasonId: string) => void;
  error?: string;
}

export const LossReasonSelector: React.FC<LossReasonSelectorProps> = ({
  reasonsForLoss,
  toggleLossReason,
  error,
}) => {
  return (
    <div>
      <Label className="font-medium">Reasons for Loss</Label>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      <div className="flex flex-wrap gap-2 mt-2">
        {lossReasons.map(reason => (
          <Badge
            key={reason.id}
            className={cn(
              "cursor-pointer select-none",
              reasonsForLoss.includes(reason.id)
                ? "bg-[#004aad] hover:bg-[#003d94]"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            )}
            onClick={() => toggleLossReason(reason.id)}
          >
            {reason.label}
            {reasonsForLoss.includes(reason.id) && (
              <X className="ml-1 h-3 w-3" />
            )}
          </Badge>
        ))}
      </div>
    </div>
  );
};
