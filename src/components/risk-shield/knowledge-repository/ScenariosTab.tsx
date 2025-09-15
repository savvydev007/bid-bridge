
import React, { useState, useMemo } from 'react';
import { TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Trash2, Loader2, Eye } from 'lucide-react';
import { useRiskScenarios } from '@/hooks/use-risk-scenarios';
import ScenarioCard from './ScenarioCard';
import ScenarioViewDialog from './ScenarioViewDialog';
import { RiskScenario } from '@/types/risk-shield';

interface ScenariosTabProps {
  searchQuery: string;
}

const ScenariosTab: React.FC<ScenariosTabProps> = ({ searchQuery }) => {
  const { scenarios, loading, deleteScenario } = useRiskScenarios();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [viewingScenario, setViewingScenario] = useState<RiskScenario | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const filteredScenarios = useMemo(() => {
    if (!searchQuery.trim()) return scenarios;
    
    const query = searchQuery.toLowerCase();
    return scenarios.filter(scenario => 
      scenario.title.toLowerCase().includes(query) ||
      scenario.description?.toLowerCase().includes(query) ||
      scenario.industry_naics?.toLowerCase().includes(query) ||
      scenario.issuing_agency?.toLowerCase().includes(query) ||
      scenario.challenges.some(challenge => challenge.toLowerCase().includes(query)) ||
      scenario.expected_outcomes.some(outcome => outcome.toLowerCase().includes(query)) ||
      scenario.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }, [scenarios, searchQuery]);

  const handleDelete = async (scenarioId: string, scenarioTitle: string) => {
    if (window.confirm(`Are you sure you want to delete "${scenarioTitle}"? This action cannot be undone.`)) {
      setDeletingId(scenarioId);
      const success = await deleteScenario(scenarioId);
      if (success) {
        // Delete was successful, the scenarios list will be updated automatically
      }
      setDeletingId(null);
    }
  };

  const handleView = (scenario: RiskScenario) => {
    setViewingScenario(scenario);
    setIsViewDialogOpen(true);
  };

  const handleCloseViewDialog = () => {
    setIsViewDialogOpen(false);
    setViewingScenario(null);
  };

  if (loading) {
    return (
      <TabsContent value="scenarios" className="space-y-4">
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-[#004aad]" />
          <span className="ml-2">Loading scenarios...</span>
        </div>
      </TabsContent>
    );
  }

  return (
    <TabsContent value="scenarios" className="space-y-4">
      {filteredScenarios.length === 0 ? (
        <div className="text-center py-12">
          {searchQuery.trim() ? (
            <>
              <p className="text-gray-500 text-lg">No scenarios found matching "{searchQuery}"</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms</p>
            </>
          ) : (
            <>
              <p className="text-gray-500 text-lg">No scenarios found</p>
              <p className="text-gray-400 text-sm mt-2">Create your first scenario using the Scenario Builder</p>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredScenarios.map((scenario) => (
            <div key={scenario.id} className="relative">
              <ScenarioCard scenario={scenario} />
              
              {/* Action buttons overlay */}
              <div className="absolute top-2 right-2 flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0 bg-white/90 hover:bg-white border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
                  onClick={() => handleView(scenario)}
                  title="View scenario"
                >
                  <Eye className="h-4 w-4" />
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0 bg-white/90 hover:bg-white border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                  onClick={() => handleDelete(scenario.id, scenario.title)}
                  disabled={deletingId === scenario.id}
                  title="Delete scenario"
                >
                  {deletingId === scenario.id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View Dialog */}
      <ScenarioViewDialog
        scenario={viewingScenario}
        isOpen={isViewDialogOpen}
        onClose={handleCloseViewDialog}
      />
    </TabsContent>
  );
};

export default ScenariosTab;
