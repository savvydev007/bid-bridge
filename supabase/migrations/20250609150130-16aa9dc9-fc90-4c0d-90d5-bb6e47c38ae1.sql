
-- Create meeting_rooms table for video meeting infrastructure
CREATE TABLE IF NOT EXISTS public.meeting_rooms (
  id TEXT PRIMARY KEY,
  meeting_id UUID NOT NULL REFERENCES public.scheduled_meetings(id) ON DELETE CASCADE,
  room_url TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  participant_count INTEGER NOT NULL DEFAULT 0,
  is_recording BOOLEAN NOT NULL DEFAULT false,
  host_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create meeting_room_participants table for tracking participants in video meetings
CREATE TABLE IF NOT EXISTS public.meeting_room_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id TEXT NOT NULL REFERENCES public.meeting_rooms(id) ON DELETE CASCADE,
  participant_id TEXT NOT NULL,
  participant_name TEXT NOT NULL,
  is_video_enabled BOOLEAN NOT NULL DEFAULT true,
  is_audio_enabled BOOLEAN NOT NULL DEFAULT true,
  joined_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  left_at TIMESTAMP WITH TIME ZONE NULL
);

-- Enable RLS on both tables
ALTER TABLE public.meeting_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meeting_room_participants ENABLE ROW LEVEL SECURITY;

-- RLS policies for meeting_rooms
CREATE POLICY "Users can view meeting rooms for their meetings" 
  ON public.meeting_rooms 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.scheduled_meetings sm 
      WHERE sm.id = meeting_rooms.meeting_id 
      AND sm.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create meeting rooms for their meetings" 
  ON public.meeting_rooms 
  FOR INSERT 
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.scheduled_meetings sm 
      WHERE sm.id = meeting_rooms.meeting_id 
      AND sm.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update meeting rooms for their meetings" 
  ON public.meeting_rooms 
  FOR UPDATE 
  USING (
    EXISTS (
      SELECT 1 FROM public.scheduled_meetings sm 
      WHERE sm.id = meeting_rooms.meeting_id 
      AND sm.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete meeting rooms for their meetings" 
  ON public.meeting_rooms 
  FOR DELETE 
  USING (
    EXISTS (
      SELECT 1 FROM public.scheduled_meetings sm 
      WHERE sm.id = meeting_rooms.meeting_id 
      AND sm.user_id = auth.uid()
    )
  );

-- RLS policies for meeting_room_participants
CREATE POLICY "Users can view participants in their meeting rooms" 
  ON public.meeting_room_participants 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.meeting_rooms mr
      JOIN public.scheduled_meetings sm ON sm.id = mr.meeting_id
      WHERE mr.id = meeting_room_participants.room_id 
      AND sm.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage participants in their meeting rooms" 
  ON public.meeting_room_participants 
  FOR ALL 
  USING (
    EXISTS (
      SELECT 1 FROM public.meeting_rooms mr
      JOIN public.scheduled_meetings sm ON sm.id = mr.meeting_id
      WHERE mr.id = meeting_room_participants.room_id 
      AND sm.user_id = auth.uid()
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS meeting_rooms_meeting_id_idx ON public.meeting_rooms(meeting_id);
CREATE INDEX IF NOT EXISTS meeting_room_participants_room_id_idx ON public.meeting_room_participants(room_id);
CREATE INDEX IF NOT EXISTS meeting_room_participants_participant_id_idx ON public.meeting_room_participants(participant_id);
