
-- First, let's completely clean up all RLS policies on meeting-related tables that might be causing conflicts

-- Drop ALL existing policies on scheduled_meetings
DROP POLICY IF EXISTS "Users can view their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can create their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can update their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can delete their own meetings" ON public.scheduled_meetings;

-- Drop ALL existing policies on meeting_participants that might be causing recursion
DROP POLICY IF EXISTS "Users can view their meeting participants" ON public.meeting_participants;
DROP POLICY IF EXISTS "Users can manage their meeting participants" ON public.meeting_participants;
DROP POLICY IF EXISTS "Users can view meeting participants for their meetings" ON public.meeting_participants;
DROP POLICY IF EXISTS "Users can manage meeting participants for their meetings" ON public.meeting_participants;

-- Drop ALL existing policies on meeting_rooms that might be causing recursion
DROP POLICY IF EXISTS "Users can view meeting rooms they host" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can create meeting rooms" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can update their meeting rooms" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can delete their meeting rooms" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can view meeting rooms for their meetings" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can create meeting rooms for their meetings" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can update meeting rooms for their meetings" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can delete meeting rooms for their meetings" ON public.meeting_rooms;

-- Drop ALL existing policies on meeting_room_participants
DROP POLICY IF EXISTS "Users can view participants in rooms they host" ON public.meeting_room_participants;
DROP POLICY IF EXISTS "Users can manage participants in rooms they host" ON public.meeting_room_participants;
DROP POLICY IF EXISTS "Users can view participants in their meeting rooms" ON public.meeting_room_participants;
DROP POLICY IF EXISTS "Users can manage participants in their meeting rooms" ON public.meeting_room_participants;

-- Now create simple, non-recursive policies for scheduled_meetings ONLY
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

-- Create simple policies for meeting_participants (no recursion)
CREATE POLICY "Users can view their meeting participants" 
  ON public.meeting_participants 
  FOR SELECT 
  USING (user_id = auth.uid());

CREATE POLICY "Users can manage their meeting participants" 
  ON public.meeting_participants 
  FOR ALL 
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Create simple policies for meeting_rooms (no recursion)
CREATE POLICY "Users can view meeting rooms they host" 
  ON public.meeting_rooms 
  FOR SELECT 
  USING (host_id = auth.uid());

CREATE POLICY "Users can create meeting rooms" 
  ON public.meeting_rooms 
  FOR INSERT 
  WITH CHECK (host_id = auth.uid());

CREATE POLICY "Users can update their meeting rooms" 
  ON public.meeting_rooms 
  FOR UPDATE 
  USING (host_id = auth.uid());

CREATE POLICY "Users can delete their meeting rooms" 
  ON public.meeting_rooms 
  FOR DELETE 
  USING (host_id = auth.uid());

-- Create simple policies for meeting_room_participants (no recursion)
CREATE POLICY "Users can view participants in rooms they host" 
  ON public.meeting_room_participants 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.meeting_rooms mr 
      WHERE mr.id = meeting_room_participants.room_id 
      AND mr.host_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage participants in rooms they host" 
  ON public.meeting_room_participants 
  FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.meeting_rooms mr 
      WHERE mr.id = meeting_room_participants.room_id 
      AND mr.host_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.meeting_rooms mr 
      WHERE mr.id = meeting_room_participants.room_id 
      AND mr.host_id = auth.uid()
    )
  );
