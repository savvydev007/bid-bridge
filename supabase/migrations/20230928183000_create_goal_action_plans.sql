
-- Create the goal_action_plans table to store GAP analysis results
CREATE TABLE IF NOT EXISTS public.goal_action_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bid_project_id UUID REFERENCES public.bid_projects(id) ON DELETE CASCADE,
  document_id UUID REFERENCES public.knowledge_bank_documents(id) ON DELETE CASCADE,
  generated_data JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  generation_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Add RLS policies
ALTER TABLE public.goal_action_plans ENABLE ROW LEVEL SECURITY;

-- Create policy to allow any user to select goal_action_plans
CREATE POLICY "All users can see goal_action_plans" 
ON public.goal_action_plans FOR SELECT USING (true);

-- Create policy to allow any user to insert goal_action_plans
CREATE POLICY "All users can create goal_action_plans" 
ON public.goal_action_plans FOR INSERT WITH CHECK (true);

-- Create policy to allow any user to update goal_action_plans
CREATE POLICY "All users can update goal_action_plans" 
ON public.goal_action_plans FOR UPDATE USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = now(); 
   RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to update updated_at on row update
CREATE TRIGGER update_goal_action_plans_updated_at
BEFORE UPDATE ON public.goal_action_plans
FOR EACH ROW
EXECUTE FUNCTION update_modified_column();
