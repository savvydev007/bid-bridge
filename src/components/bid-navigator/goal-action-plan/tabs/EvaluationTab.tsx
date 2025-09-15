
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ExtractedData } from '../../document-upload/types';
import { safeAccess } from '../utils/safeAccess';

interface EvaluationTabProps {
  data: ExtractedData;
}

const EvaluationTab: React.FC<EvaluationTabProps> = ({ data }) => {
  // Extract evaluation criteria data
  const evaluationCriteria = extractEvaluationCriteria(data);
  
  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-lg font-semibold text-[#004aad] mb-4">Evaluation Criteria</h3>
        <ScrollArea className="h-[400px] rounded-md border p-4">
          {evaluationCriteria && evaluationCriteria.length > 0 ? (
            <ul className="list-disc list-inside space-y-3">
              {evaluationCriteria.map((item: any, index: number) => (
                <li key={index} className="text-gray-700 mb-2">
                  {typeof item === 'string' ? item : (
                    <div>
                      <strong>{item.criterion || item.name || `Criterion ${index + 1}`}</strong>
                      {item.weight && <span className="ml-2 text-gray-600">(Weight: {item.weight})</span>}
                      {item.description && <p className="ml-6 mt-1 text-gray-700">{item.description}</p>}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No evaluation criteria found in the document.</p>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

// Helper function to extract evaluation criteria
const extractEvaluationCriteria = (data: ExtractedData): any[] => {
  return (
    safeAccess<any[]>(data, 'evaluationCriteria', []) ||
    safeAccess<any[]>(data, 'evaluationCriteria.criteria', []) ||
    safeAccess<any[]>(data, 'evaluation.criteria', []) ||
    []
  );
};

export default EvaluationTab;
