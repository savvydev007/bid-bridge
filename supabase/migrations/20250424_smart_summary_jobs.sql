
-- Create a table to track smart summary generation jobs
CREATE TABLE IF NOT EXISTS public.smart_summary_jobs (
  id UUID NOT NULL PRIMARY KEY,
  project_id UUID REFERENCES public.bid_projects(id) ON DELETE SET NULL,
  document_id UUID REFERENCES public.knowledge_bank_documents(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  categories JSONB NOT NULL DEFAULT '{}'::jsonb,
  result JSONB,
  error TEXT,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create an index for quick lookup by document_id
CREATE INDEX IF NOT EXISTS idx_smart_summary_jobs_document_id ON public.smart_summary_jobs(document_id);

-- Create an index for quick lookup by project_id
CREATE INDEX IF NOT EXISTS idx_smart_summary_jobs_project_id ON public.smart_summary_jobs(project_id);

-- Update the smart_summaries table to ensure consistent structure
ALTER TABLE public.smart_summaries ADD COLUMN IF NOT EXISTS bid_project_id UUID REFERENCES public.bid_projects(id) ON DELETE SET NULL;
ALTER TABLE public.smart_summaries ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT now();
ALTER TABLE public.smart_summaries ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();

-- Update the config.toml to allow the edge functions to access the database
-- Note: This will be handled in the full config.toml file update
