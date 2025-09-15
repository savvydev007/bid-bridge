
import { createClient } from "https://esm.sh/@supabase/supabase-js";
import { ExtractionResponse } from '../types/interface.ts';

const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing required environment variables: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
}

const supabase = createClient(supabaseUrl, supabaseKey);

export async function createGoalActionPlan(
  projectId: string,
  documentId: string,
  data: ExtractionResponse
): Promise<string> {
  const { data: result, error } = await supabase
    .from('goal_action_plans')
    .insert({
      bid_project_id: projectId,
      document_id: documentId,
      generated_data: data
    })
    .select()
    .single();

  if (error) throw error;
  return result.id;
}

export function updateGoalActionPlan(
  goalActionPlanId: string,
  data: ExtractionResponse
): void {
  supabase
    .from('goal_action_plans')
    .update({ generated_data: data })
    .eq('id', goalActionPlanId);
} 
