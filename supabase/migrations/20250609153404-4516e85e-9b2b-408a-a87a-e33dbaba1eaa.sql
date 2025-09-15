
-- First, let's temporarily disable RLS on scheduled_meetings to stop the recursion
ALTER TABLE public.scheduled_meetings DISABLE ROW LEVEL SECURITY;

-- Drop any remaining policies that might be causing issues
DROP POLICY IF EXISTS "Users can view their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can create their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can update their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can delete their own meetings" ON public.scheduled_meetings;

-- Re-enable RLS
ALTER TABLE public.scheduled_meetings ENABLE ROW LEVEL SECURITY;

-- Create completely safe, non-recursive policies
CREATE POLICY "scheduled_meetings_select_policy" 
  ON public.scheduled_meetings 
  FOR SELECT 
  USING (user_id = auth.uid());

CREATE POLICY "scheduled_meetings_insert_policy" 
  ON public.scheduled_meetings 
  FOR INSERT 
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "scheduled_meetings_update_policy" 
  ON public.scheduled_meetings 
  FOR UPDATE 
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "scheduled_meetings_delete_policy" 
  ON public.scheduled_meetings 
  FOR DELETE 
  USING (user_id = auth.uid());
