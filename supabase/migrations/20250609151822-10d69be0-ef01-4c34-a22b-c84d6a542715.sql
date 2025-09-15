
-- Drop existing policies that might be causing infinite recursion on scheduled_meetings
DROP POLICY IF EXISTS "Users can view their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can create their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can update their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can delete their own meetings" ON public.scheduled_meetings;

-- Create simple, non-recursive RLS policies for scheduled_meetings
CREATE POLICY "Users can view their own meetings" 
  ON public.scheduled_meetings 
  FOR SELECT 
  USING (user_id = auth.uid());

CREATE POLICY "Users can create their own meetings" 
  ON public.scheduled_meetings 
  FOR INSERT 
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update their own meetings" 
  ON public.scheduled_meetings 
  FOR UPDATE 
  USING (user_id = auth.uid());

CREATE POLICY "Users can delete their own meetings" 
  ON public.scheduled_meetings 
  FOR DELETE 
  USING (user_id = auth.uid());
