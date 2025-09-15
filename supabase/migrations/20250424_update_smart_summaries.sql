
-- Ensure smart_summaries table has the right structure
ALTER TABLE IF EXISTS public.smart_summaries
  ADD COLUMN IF NOT EXISTS bid_project_id UUID REFERENCES public.bid_projects(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  ADD COLUMN IF NOT EXISTS cleaned_text TEXT;

-- Create table for tracking smart summary generation jobs
CREATE TABLE IF NOT EXISTS public.smart_summary_jobs (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES public.bid_projects(id) ON DELETE SET NULL,
  document_id UUID REFERENCES public.knowledge_bank_documents(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending',
  progress INTEGER NOT NULL DEFAULT 0,
  categories JSONB NOT NULL DEFAULT '{}'::jsonb,
  result JSONB,
  error TEXT,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  
  -- Add constraint to ensure status is valid
  CONSTRAINT smart_summary_jobs_status_check 
    CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
    
  -- Add constraint to ensure progress is between 0 and 100
  CONSTRAINT smart_summary_jobs_progress_check 
    CHECK (progress >= 0 AND progress <= 100)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_smart_summary_jobs_document_id 
  ON public.smart_summary_jobs(document_id);

CREATE INDEX IF NOT EXISTS idx_smart_summary_jobs_project_id 
  ON public.smart_summary_jobs(project_id);

CREATE INDEX IF NOT EXISTS idx_smart_summary_jobs_status 
  ON public.smart_summary_jobs(status);

-- Create index on smart_summaries for document_id lookup
CREATE INDEX IF NOT EXISTS idx_smart_summaries_document_id 
  ON public.smart_summaries(document_id);

-- Create index on smart_summaries for project_id lookup
CREATE INDEX IF NOT EXISTS idx_smart_summaries_project_id 
  ON public.smart_summaries(bid_project_id);
