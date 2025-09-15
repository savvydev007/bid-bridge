
-- Add RLS policies for goal_action_plans table

-- First, ensure RLS is enabled
ALTER TABLE public.goal_action_plans ENABLE ROW LEVEL SECURITY;

-- Create policy to allow any user to select goal_action_plans
CREATE POLICY IF NOT EXISTS "All users can see goal_action_plans" 
ON public.goal_action_plans FOR SELECT USING (true);

-- Create policy to allow any user to insert goal_action_plans
CREATE POLICY IF NOT EXISTS "All users can create goal_action_plans" 
ON public.goal_action_plans FOR INSERT WITH CHECK (true);

-- Create policy to allow any user to update goal_action_plans
CREATE POLICY IF NOT EXISTS "All users can update goal_action_plans" 
ON public.goal_action_plans FOR UPDATE USING (true);
