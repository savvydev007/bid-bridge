
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { MessageSquare, AlertCircle, ThumbsDown, Pencil, Trash2 } from 'lucide-react';
import { FeedbackEntry } from '../PatternSight';
import { Button } from '@/components/ui/button';

interface FeedbackInsightsProps {
  entries: FeedbackEntry[];
  onEdit: (outcome: any) => void;
  onDelete: (id: number) => void;
}

const FeedbackInsights: React.FC<FeedbackInsightsProps> = ({ entries = [], onEdit, onDelete }) => {
  return (
    <Card className="border border-gray-200 shadow-sm h-full">
      <CardHeader className="bg-gray-50 border-b border-gray-100">
        <CardTitle className="text-xl text-gray-800 flex items-center">
          <span className="bg-purple-100 p-2 rounded-full mr-3">
            <MessageSquare className="h-5 w-5 text-purple-600" />
          </span>
          Feedback Insights
        </CardTitle>
        <CardDescription>
          Review feedback to improve your future bids
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        {!entries || entries.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No feedback recorded yet. Add outcomes with feedback to get insights.
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map(entry => (
              <div key={entry.id} data-bid-id={entry.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-900">{entry.bidTitle}</h3>
                  <div className="flex space-x-1">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-7 w-7 p-0"
                      onClick={() => {
                        // We need to find the associated outcome to edit
                        onEdit({
                          id: entry.id,
                          title: entry.bidTitle,
                          feedback: entry
                        });
                      }}
                    >
                      <Pencil className="h-4 w-4 text-gray-500 hover:text-[#004aad]" />
                      <span className="sr-only">Edit</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-7 w-7 p-0"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this feedback?')) {
                          onDelete(entry.id);
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-gray-500 hover:text-red-500" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                </div>
                
                {entry.agencyFeedback && (
                  <div className="mb-3">
                    <div className="text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1 text-gray-500" /> 
                      Agency Feedback
                    </div>
                    <p className="text-sm text-gray-600 ml-5">{entry.agencyFeedback}</p>
                  </div>
                )}
                
                {entry.selfEvaluation && (
                  <div className="mb-3">
                    <div className="text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1 text-gray-500" /> 
                      Self-Evaluation
                    </div>
                    <p className="text-sm text-gray-600 ml-5">{entry.selfEvaluation}</p>
                  </div>
                )}
                
                {entry.reasonLost && (
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <ThumbsDown className="h-4 w-4 mr-1 text-gray-500" /> 
                      Reason Lost
                    </div>
                    <p className="text-sm text-gray-600 ml-5">{entry.reasonLost}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FeedbackInsights;
