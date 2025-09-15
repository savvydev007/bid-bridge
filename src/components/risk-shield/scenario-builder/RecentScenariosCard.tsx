
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Play, MoreHorizontal } from 'lucide-react';
import { useRiskScenarios } from '@/hooks/use-risk-scenarios';
import { format } from 'date-fns';

const RecentScenariosCard: React.FC = () => {
  const { scenarios, loading } = useRiskScenarios();

  const recentScenarios = scenarios.slice(0, 3);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'deadline': return '⏰';
      case 'scope': return '📋';
      case 'pricing': return '💰';
      case 'protest': return '⚖️';
      default: return '🎯';
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#004aad]" />
            Recent Scenarios
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-100 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#004aad]" />
          Recent Scenarios
        </CardTitle>
      </CardHeader>
      <CardContent>
        {recentScenarios.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            <p className="text-sm">No scenarios created yet</p>
            <p className="text-xs mt-1">Create your first scenario to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentScenarios.map((scenario) => (
              <div key={scenario.id} className="border rounded-lg p-3 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{getTypeIcon(scenario.scenario_type)}</span>
                      <h4 className="font-medium text-sm line-clamp-1">{scenario.title}</h4>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${getDifficultyColor(scenario.difficulty)}`}
                      >
                        {scenario.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {scenario.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500">
                      {format(new Date(scenario.created_at), 'MMM d, yyyy')}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                      <Play className="h-3 w-3" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentScenariosCard;
