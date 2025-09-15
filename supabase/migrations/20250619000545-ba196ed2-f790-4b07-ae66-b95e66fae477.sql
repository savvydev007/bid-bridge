
-- Add assigned_projects column to team_members table
ALTER TABLE public.team_members 
ADD COLUMN assigned_projects JSONB DEFAULT '[]'::jsonb;
