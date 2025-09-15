
-- Emergency fix: Completely disable RLS and remove ALL policies to stop infinite recursion
ALTER TABLE public.scheduled_meetings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_participants DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_rooms DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_room_participants DISABLE ROW LEVEL SECURITY;

-- Drop ALL existing policies completely (including any we might have missed)
DO $$ 
DECLARE
    policy_record RECORD;
BEGIN
    -- Drop all policies on scheduled_meetings
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'scheduled_meetings' AND schemaname = 'public'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.scheduled_meetings', policy_record.policyname);
    END LOOP;
    
    -- Drop all policies on meeting_participants
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'meeting_participants' AND schemaname = 'public'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.meeting_participants', policy_record.policyname);
    END LOOP;
    
    -- Drop all policies on meeting_rooms
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'meeting_rooms' AND schemaname = 'public'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.meeting_rooms', policy_record.policyname);
    END LOOP;
    
    -- Drop all policies on meeting_room_participants
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'meeting_room_participants' AND schemaname = 'public'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.meeting_room_participants', policy_record.policyname);
    END LOOP;
END $$;

-- Re-enable RLS on all tables
ALTER TABLE public.scheduled_meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_room_participants ENABLE ROW LEVEL SECURITY;

-- Create completely new, simple policies with NO cross-table references

-- Scheduled meetings policies (only user_id comparison)
CREATE POLICY "meetings_select_simple" ON public.scheduled_meetings FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "meetings_insert_simple" ON public.scheduled_meetings FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "meetings_update_simple" ON public.scheduled_meetings FOR UPDATE USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "meetings_delete_simple" ON public.scheduled_meetings FOR DELETE USING (user_id = auth.uid());

-- Meeting participants policies (only user_id comparison)
CREATE POLICY "participants_select_simple" ON public.meeting_participants FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "participants_insert_simple" ON public.meeting_participants FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "participants_update_simple" ON public.meeting_participants FOR UPDATE USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "participants_delete_simple" ON public.meeting_participants FOR DELETE USING (user_id = auth.uid());

-- Meeting rooms policies (only host_id comparison)
CREATE POLICY "rooms_select_simple" ON public.meeting_rooms FOR SELECT USING (host_id = auth.uid());
CREATE POLICY "rooms_insert_simple" ON public.meeting_rooms FOR INSERT WITH CHECK (host_id = auth.uid());
CREATE POLICY "rooms_update_simple" ON public.meeting_rooms FOR UPDATE USING (host_id = auth.uid()) WITH CHECK (host_id = auth.uid());
CREATE POLICY "rooms_delete_simple" ON public.meeting_rooms FOR DELETE USING (host_id = auth.uid());

-- Meeting room participants policies (only participant_id comparison)
CREATE POLICY "room_participants_select_simple" ON public.meeting_room_participants FOR SELECT USING (participant_id = auth.uid()::text);
CREATE POLICY "room_participants_insert_simple" ON public.meeting_room_participants FOR INSERT WITH CHECK (participant_id = auth.uid()::text);
CREATE POLICY "room_participants_update_simple" ON public.meeting_room_participants FOR UPDATE USING (participant_id = auth.uid()::text) WITH CHECK (participant_id = auth.uid()::text);
CREATE POLICY "room_participants_delete_simple" ON public.meeting_room_participants FOR DELETE USING (participant_id = auth.uid()::text);
