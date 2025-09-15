
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRiskScenarios } from '@/hooks/use-risk-scenarios';
import { Loader2, FileText } from 'lucide-react';

interface TemplatesTabProps {
  onScenarioCreated: (scenarioId: string) => void;
}

const TemplatesTab: React.FC<TemplatesTabProps> = ({ onScenarioCreated }) => {
  const { templates, loading } = useRiskScenarios();

  if (loading) {
    return (
      <Card className="p-6 text-center">
        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
        <p>Loading templates...</p>
      </Card>
    );
  }

  if (templates.length === 0) {
    return (
      <Card className="p-6 text-center">
        <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Templates Available</h3>
        <p className="text-gray-600 text-sm mb-4">
          Templates will appear here once they are created. Start by creating custom scenarios 
          and converting them to templates for reuse.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4">
        {templates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{template.title}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                </div>
                <Button
                  size="sm"
                  onClick={() => onScenarioCreated(template.id)}
                  className="bg-[#004aad] hover:bg-[#003a8c]"
                >
                  Use Template
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary">{template.scenario_type}</Badge>
                <Badge variant="outline">{template.difficulty}</Badge>
                {template.template_category && (
                  <Badge variant="outline">{template.template_category}</Badge>
                )}
              </div>
              
              {template.challenges.length > 0 && (
                <div className="text-sm">
                  <span className="font-medium">Key Challenges: </span>
                  <span className="text-gray-600">
                    {template.challenges.slice(0, 3).join(', ')}
                    {template.challenges.length > 3 && '...'}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TemplatesTab;
