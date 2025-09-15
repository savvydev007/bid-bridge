
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, CheckCircle, Clock, AlertCircle, User, Calendar, Building } from 'lucide-react';

interface DocumentStatsCardProps {
  proposalType: string;
  documentStyle: string;
  stats: {
    totalQuestions: number;
    answeredQuestions: number;
    wordCount: number;
    completionPercentage: number;
  };
  currentDate: string;
}

const DocumentStatsCard: React.FC<DocumentStatsCardProps> = ({
  proposalType,
  documentStyle,
  stats,
  currentDate
}) => {
  const formatProposalType = (type: string) => {
    return type
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  return (
    <Card className="border border-gray-200 bg-gradient-to-r from-[#f8f9fa] to-white">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Document Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#004aad]" />
              Document Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Building className="h-3 w-3 text-gray-500" />
                <span className="text-gray-600">Type:</span>
                <span className="font-medium">{formatProposalType(proposalType)}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-3 w-3 text-gray-500" />
                <span className="text-gray-600">Style:</span>
                <span className="font-medium capitalize">{documentStyle}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-3 w-3 text-gray-500" />
                <span className="text-gray-600">Created:</span>
                <span className="font-medium">{currentDate}</span>
              </div>
            </div>
          </div>

          {/* Completion Status */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              {stats.completionPercentage === 100 ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <Clock className="h-4 w-4 text-orange-500" />
              )}
              Completion Status
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Progress:</span>
                <span className={`font-medium ${stats.completionPercentage === 100 ? 'text-green-600' : 'text-orange-600'}`}>
                  {stats.completionPercentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    stats.completionPercentage === 100 ? 'bg-green-500' : 'bg-orange-500'
                  }`}
                  style={{ width: `${stats.completionPercentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{stats.answeredQuestions} of {stats.totalQuestions} sections</span>
                {stats.completionPercentage < 100 && (
                  <span className="flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {stats.totalQuestions - stats.answeredQuestions} remaining
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Document Stats */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#004aad]" />
              Document Stats
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Word Count:</span>
                <span className="font-medium">{stats.wordCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Sections:</span>
                <span className="font-medium">{stats.totalQuestions}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Est. Pages:</span>
                <span className="font-medium">{Math.max(1, Math.ceil(stats.wordCount / 250))}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DocumentStatsCard;
