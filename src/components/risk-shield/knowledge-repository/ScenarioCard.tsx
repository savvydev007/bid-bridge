
import React from 'react';
import { Bookmark, Calendar, DollarSign, Building2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RiskScenario } from '@/types/risk-shield';

interface ScenarioCardProps {
  scenario: RiskScenario;
}

const ScenarioCard: React.FC<ScenarioCardProps> = ({ scenario }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'expert':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-gray-100 text-gray-800';
      case 'archived':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-2 bg-[#004aad]"></div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1 min-w-0 pr-16"> {/* Added right padding for overlay buttons */}
            <h3 className="font-semibold text-lg truncate mb-2">{scenario.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">
              {scenario.description || 'No description available'}
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={getDifficultyColor(scenario.difficulty)}>
            {scenario.difficulty}
          </Badge>
          <Badge className={getStatusColor(scenario.status)}>
            {scenario.status}
          </Badge>
          <Badge variant="outline">
            {scenario.scenario_type}
          </Badge>
        </div>

        {/* Additional scenario info */}
        <div className="space-y-2 mb-4 text-xs text-gray-500">
          {scenario.issuing_agency && (
            <div className="flex items-center gap-1">
              <Building2 className="h-3 w-3" />
              <span className="truncate">{scenario.issuing_agency}</span>
            </div>
          )}
          {scenario.submission_deadline && (
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Due: {scenario.submission_deadline}</span>
            </div>
          )}
          {scenario.contract_value && (
            <div className="flex items-center gap-1">
              <DollarSign className="h-3 w-3" />
              <span>{scenario.contract_value}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Created: {formatDate(scenario.created_at)}
          </div>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 flex-shrink-0">
            <Bookmark className="h-4 w-4 text-gray-400" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScenarioCard;
