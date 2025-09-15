
-- This migration creates the functions needed for the SmartSummaryDiagnostics component
-- The component references an RPC function get_summary_jobs that doesn't exist yet

-- Function to get summary jobs for a document
CREATE OR REPLACE FUNCTION public.get_summary_jobs(document_id_param UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result JSONB;
BEGIN
  -- First check if the table exists
  IF EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public'
    AND table_name = 'smart_summary_jobs'
  ) THEN
    -- Table exists, get job data
    SELECT 
      COALESCE(
        jsonb_agg(
          jsonb_build_object(
            'id', id,
            'document_id', document_id,
            'status', status,
            'progress', progress,
            'created_at', created_at,
            'updated_at', updated_at
          )
        ),
        '[]'::jsonb
      ) INTO result
    FROM public.smart_summary_jobs
    WHERE document_id = document_id_param
    ORDER BY created_at DESC
    LIMIT 5;
    
    RETURN result;
  ELSE
    -- Table doesn't exist yet
    RETURN '[]'::jsonb;
  END IF;
END;
$$;

-- Function to get a specific job by ID
CREATE OR REPLACE FUNCTION public.get_job_by_id(job_id_param TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result JSONB;
BEGIN
  -- First check if the table exists
  IF EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public'
    AND table_name = 'smart_summary_jobs'
  ) THEN
    -- Table exists, get job data
    SELECT 
      jsonb_build_object(
        'id', id,
        'document_id', document_id,
        'status', status,
        'progress', progress,
        'created_at', created_at,
        'updated_at', updated_at
      ) INTO result
    FROM public.smart_summary_jobs
    WHERE id = job_id_param;
    
    RETURN result;
  ELSE
    -- Table doesn't exist yet
    RETURN NULL;
  END IF;
END;
$$;

-- Function to get latest job for a document
CREATE OR REPLACE FUNCTION public.get_latest_job_for_document(document_id_param UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result JSONB;
BEGIN
  -- First check if the table exists
  IF EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public'
    AND table_name = 'smart_summary_jobs'
  ) THEN
    -- Table exists, get job data
    SELECT 
      jsonb_agg(
        jsonb_build_object(
          'id', id,
          'document_id', document_id,
          'status', status,
          'progress', progress,
          'created_at', created_at,
          'updated_at', updated_at
        )
      ) INTO result
    FROM public.smart_summary_jobs
    WHERE document_id = document_id_param
    ORDER BY created_at DESC
    LIMIT 1;
    
    RETURN result;
  ELSE
    -- Table doesn't exist yet
    RETURN '[]'::jsonb;
  END IF;
END;
$$;
