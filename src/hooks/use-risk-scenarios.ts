
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import { RiskScenario, CreateScenarioData, MitigationPlan } from '@/types/risk-shield';

export const useRiskScenarios = () => {
  const [scenarios, setScenarios] = useState<RiskScenario[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const convertDbScenarioToRiskScenario = (dbScenario: any): RiskScenario => {
    return {
      ...dbScenario,
      challenges: dbScenario.challenges || [],
      expected_outcomes: dbScenario.expected_outcomes || [],
      tags: dbScenario.tags || [],
      reference_docs: dbScenario.reference_docs || [],
      mitigation_plan: dbScenario.mitigation_plan ? 
        (typeof dbScenario.mitigation_plan === 'string' ? 
          JSON.parse(dbScenario.mitigation_plan) : 
          dbScenario.mitigation_plan) as MitigationPlan : undefined
    };
  };

  const fetchScenarios = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('risk_scenarios')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching scenarios:', error);
        return;
      }

      const convertedScenarios = data?.map(convertDbScenarioToRiskScenario) || [];
      setScenarios(convertedScenarios);
    } catch (error) {
      console.error('Error in fetchScenarios:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchScenarioById = async (id: string): Promise<RiskScenario | null> => {
    try {
      const { data, error } = await supabase
        .from('risk_scenarios')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching scenario:', error);
        return null;
      }

      return convertDbScenarioToRiskScenario(data);
    } catch (error) {
      console.error('Error in fetchScenarioById:', error);
      return null;
    }
  };

  const createScenario = async (scenarioData: CreateScenarioData): Promise<string | null> => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Error",
          description: "You must be logged in to create scenarios",
          variant: "destructive",
        });
        return null;
      }

      const scenarioToInsert = {
        user_id: user.id,
        title: scenarioData.title,
        description: scenarioData.description || null,
        scenario_type: scenarioData.scenario_type,
        difficulty: scenarioData.difficulty,
        industry_naics: scenarioData.industry_naics || null,
        solicitation_type: scenarioData.solicitation_type || null,
        issuing_agency: scenarioData.issuing_agency || null,
        challenges: scenarioData.challenges,
        expected_outcomes: scenarioData.expected_outcomes,
        tags: scenarioData.tags,
        reference_docs: [],
        status: 'draft' as const,
        is_template: false,
        template_category: null,
        assigned_to_team: false,
        solicitation_number: scenarioData.solicitation_number || null,
        lead_name: scenarioData.lead_name || null,
        lead_title: scenarioData.lead_title || null,
        lead_role: scenarioData.lead_role || null,
        lead_email: scenarioData.lead_email || null,
        submission_deadline: scenarioData.submission_deadline || null,
        contract_value: scenarioData.contract_value || null,
        proposal_submitted: scenarioData.proposal_submitted || false,
        rfp_link: scenarioData.rfp_link || null,
        mitigation_plan: scenarioData.mitigation_plan ? JSON.parse(JSON.stringify(scenarioData.mitigation_plan)) : null,
      };

      const { data, error } = await supabase
        .from('risk_scenarios')
        .insert(scenarioToInsert)
        .select()
        .single();

      if (error) {
        console.error('Error creating scenario:', error);
        toast({
          title: "Error",
          description: "Failed to create scenario",
          variant: "destructive",
        });
        return null;
      }

      const newScenario = convertDbScenarioToRiskScenario(data);
      setScenarios(prev => [newScenario, ...prev]);
      
      toast({
        title: "Success",
        description: "Scenario created successfully",
      });

      return data.id;
    } catch (error) {
      console.error('Error in createScenario:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
      return null;
    }
  };

  const updateScenario = async (id: string, updates: Partial<RiskScenario>): Promise<boolean> => {
    try {
      const updateData = {
        ...updates,
        mitigation_plan: updates.mitigation_plan ? JSON.parse(JSON.stringify(updates.mitigation_plan)) : null,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('risk_scenarios')
        .update(updateData)
        .eq('id', id);

      if (error) {
        console.error('Error updating scenario:', error);
        toast({
          title: "Error",
          description: "Failed to update scenario",
          variant: "destructive",
        });
        return false;
      }

      setScenarios(prev => 
        prev.map(scenario => 
          scenario.id === id ? { ...scenario, ...updates } : scenario
        )
      );

      toast({
        title: "Success",
        description: "Scenario updated successfully",
      });

      return true;
    } catch (error) {
      console.error('Error in updateScenario:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
      return false;
    }
  };

  const deleteScenario = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('risk_scenarios')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting scenario:', error);
        toast({
          title: "Error",
          description: "Failed to delete scenario",
          variant: "destructive",
        });
        return false;
      }

      setScenarios(prev => prev.filter(scenario => scenario.id !== id));
      
      toast({
        title: "Success",
        description: "Scenario deleted successfully",
      });

      return true;
    } catch (error) {
      console.error('Error in deleteScenario:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
      return false;
    }
  };

  // Filter templates from scenarios
  const templates = scenarios.filter(scenario => scenario.is_template);

  useEffect(() => {
    fetchScenarios();
  }, []);

  return {
    scenarios,
    templates,
    loading,
    createScenario,
    updateScenario,
    deleteScenario,
    fetchScenarioById,
    refetch: fetchScenarios,
  };
};
