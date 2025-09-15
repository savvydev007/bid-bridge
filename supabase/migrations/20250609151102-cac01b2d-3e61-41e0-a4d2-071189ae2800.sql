
-- Drop existing policies that are causing infinite recursion
DROP POLICY IF EXISTS "Users can view meeting rooms for their meetings" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can create meeting rooms for their meetings" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can update meeting rooms for their meetings" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can delete meeting rooms for their meetings" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can view participants in their meeting rooms" ON public.meeting_room_participants;
DROP POLICY IF EXISTS "Users can manage participants in their meeting rooms" ON public.meeting_room_participants;

-- Also fix the existing policies causing issues with scheduled_meetings and meeting_participants
DROP POLICY IF EXISTS "Users can view meeting participants for their meetings" ON public.meeting_participants;
DROP POLICY IF EXISTS "Users can manage meeting participants for their meetings" ON public.meeting_participants;

-- Create simpler, non-recursive RLS policies for meeting_rooms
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

-- Create simpler policies for meeting_room_participants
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
  );

-- Fix the meeting_participants policies to be simpler
CREATE POLICY "Users can view their meeting participants" 
  ON public.meeting_participants 
  FOR SELECT 
  USING (user_id = auth.uid());

CREATE POLICY "Users can manage their meeting participants" 
  ON public.meeting_participants 
  FOR ALL 
  USING (user_id = auth.uid());
