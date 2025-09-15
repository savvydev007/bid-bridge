
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Archive } from 'lucide-react';

const ReminderCard: React.FC = () => {
  return (
    <Card className="mx-auto max-w-2xl mb-6 border-l-4 border-l-[#ffd700] bg-gradient-to-r from-[#ffd700]/5 to-transparent">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3">
          <Archive className="h-5 w-5 text-[#004aad] mt-0.5 flex-shrink-0" />
          <div className="text-left">
            <h4 className="font-medium text-[#004aad] mb-2">🔹 Reminder</h4>
            <p className="text-sm text-gray-700">
              Be sure to save any uploaded documents — like resumes, certifications, diagrams, or specs — in your Vendor Vault for future use and easy access across proposals.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ReminderCard;
