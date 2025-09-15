
-- Create the smart_summary_jobs table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.smart_summary_jobs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  document_id UUID REFERENCES public.knowledge_bank_documents(id),
  status TEXT NOT NULL DEFAULT 'pending',
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  error TEXT,
  result JSONB
);

-- Add comment
COMMENT ON TABLE public.smart_summary_jobs IS 'Tracks the status of smart summary generation jobs';

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS smart_summary_jobs_document_id_idx ON public.smart_summary_jobs(document_id);
CREATE INDEX IF NOT EXISTS smart_summary_jobs_status_idx ON public.smart_summary_jobs(status);

-- Create a function to get summary jobs for a document
CREATE OR REPLACE FUNCTION public.get_summary_jobs(document_id_param UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  result JSONB;
BEGIN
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
END;
$$;
