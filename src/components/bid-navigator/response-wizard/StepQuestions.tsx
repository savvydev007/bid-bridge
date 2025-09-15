
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Question } from './types';
import SaveProgressButton from '@/components/pro-brief-builder/response-wizard/components/SaveProgressButton';

interface StepQuestionsProps {
  questions: Question[];
  answers: Record<string, string>;
  onChange: (id: string, value: string) => void;
  onSave?: () => Promise<void> | void;
}

const StepQuestions: React.FC<StepQuestionsProps> = ({
  questions,
  answers,
  onChange,
  onSave
}) => {
  const handleSaveProgress = async () => {
    if (onSave) {
      await onSave();
    } else {
      // Default save behavior if no custom save function provided
      const saveData = {
        answers,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('bid-navigator-progress', JSON.stringify(saveData));
    }
  };

  return (
    <div className="space-y-4">
      {questions.map((question) => (
        <Card key={question.id} className="border-[#007bff]/20">
          <CardContent className="p-4 pt-4">
            <Label className="text-[#004aad] font-medium mb-2 block">
              {question.label}
            </Label>
            
            {question.type === 'textarea' ? (
              <Textarea
                placeholder={question.placeholder || 'Type your answer here... (Skip if this question doesn\'t apply to your business)'}
                className="min-h-[100px] border-[#007bff]/20"
                style={{ textAlign: 'left' }}
                value={answers[question.id] || ''}
                onChange={(e) => onChange(question.id, e.target.value)}
              />
            ) : (
              <Input
                placeholder={question.placeholder || 'Type your answer here... (Skip if this question doesn\'t apply to your business)'}
                className="border-[#007bff]/20"
                style={{ textAlign: 'left' }}
                value={answers[question.id] || ''}
                onChange={(e) => onChange(question.id, e.target.value)}
              />
            )}
          </CardContent>
        </Card>
      ))}

      {/* Save Progress Button */}
      <div className="flex justify-center pt-4">
        <SaveProgressButton 
          onSave={handleSaveProgress}
          className="w-full sm:w-auto"
        />
      </div>
    </div>
  );
};

export default StepQuestions;
