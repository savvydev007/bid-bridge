
-- First, let's disable RLS on all meeting-related tables to stop recursion
ALTER TABLE public.scheduled_meetings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_participants DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_rooms DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_room_participants DISABLE ROW LEVEL SECURITY;

-- Drop ALL existing policies that might be causing recursion
DROP POLICY IF EXISTS "Users can view their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can create their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can update their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "Users can delete their own meetings" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "scheduled_meetings_select_policy" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "scheduled_meetings_insert_policy" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "scheduled_meetings_update_policy" ON public.scheduled_meetings;
DROP POLICY IF EXISTS "scheduled_meetings_delete_policy" ON public.scheduled_meetings;

DROP POLICY IF EXISTS "Users can view their meeting participants" ON public.meeting_participants;
DROP POLICY IF EXISTS "Users can manage their meeting participants" ON public.meeting_participants;
DROP POLICY IF EXISTS "Users can view meeting participants for their meetings" ON public.meeting_participants;
DROP POLICY IF EXISTS "Users can manage meeting participants for their meetings" ON public.meeting_participants;

DROP POLICY IF EXISTS "Users can view meeting rooms they host" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can create meeting rooms" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can update their meeting rooms" ON public.meeting_rooms;
DROP POLICY IF EXISTS "Users can delete their meeting rooms" ON public.meeting_rooms;

DROP POLICY IF EXISTS "Users can view participants in rooms they host" ON public.meeting_room_participants;
DROP POLICY IF EXISTS "Users can manage participants in rooms they host" ON public.meeting_room_participants;

-- Re-enable RLS on all tables
ALTER TABLE public.scheduled_meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_room_participants ENABLE ROW LEVEL SECURITY;

-- Create simple, non-recursive policies for scheduled_meetings
CREATE POLICY "meetings_select" ON public.scheduled_meetings FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "meetings_insert" ON public.scheduled_meetings FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "meetings_update" ON public.scheduled_meetings FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "meetings_delete" ON public.scheduled_meetings FOR DELETE USING (user_id = auth.uid());

-- Create simple policies for meeting_participants (no joins to other meeting tables)
CREATE POLICY "participants_select" ON public.meeting_participants FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "participants_insert" ON public.meeting_participants FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "participants_update" ON public.meeting_participants FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "participants_delete" ON public.meeting_participants FOR DELETE USING (user_id = auth.uid());

-- Create simple policies for meeting_rooms
CREATE POLICY "rooms_select" ON public.meeting_rooms FOR SELECT USING (host_id = auth.uid());
CREATE POLICY "rooms_insert" ON public.meeting_rooms FOR INSERT WITH CHECK (host_id = auth.uid());
CREATE POLICY "rooms_update" ON public.meeting_rooms FOR UPDATE USING (host_id = auth.uid());
CREATE POLICY "rooms_delete" ON public.meeting_rooms FOR DELETE USING (host_id = auth.uid());

-- For meeting_room_participants, we'll allow access based on participant_id matching auth.uid()
CREATE POLICY "room_participants_select" ON public.meeting_room_participants FOR SELECT USING (participant_id = auth.uid()::text);
CREATE POLICY "room_participants_insert" ON public.meeting_room_participants FOR INSERT WITH CHECK (participant_id = auth.uid()::text);
CREATE POLICY "room_participants_update" ON public.meeting_room_participants FOR UPDATE USING (participant_id = auth.uid()::text);
CREATE POLICY "room_participants_delete" ON public.meeting_room_participants FOR DELETE USING (participant_id = auth.uid()::text);
