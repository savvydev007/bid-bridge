
-- Create RPC function to ensure smart_summary_jobs table exists
CREATE OR REPLACE FUNCTION public.create_smart_summary_jobs_if_not_exists()
RETURNS void AS $$
BEGIN
  -- Check if table exists and create it if it doesn't
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'smart_summary_jobs') THEN
    CREATE TABLE public.smart_summary_jobs (
      id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
      document_id UUID REFERENCES public.knowledge_bank_documents(id) ON DELETE CASCADE,
      project_id UUID REFERENCES public.bid_projects(id) ON DELETE SET NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
      progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
      categories JSONB NOT NULL DEFAULT '{}'::jsonb,
      result JSONB,
      error TEXT,
      started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
    );
    
    -- Create indexes for fast lookups
    CREATE INDEX IF NOT EXISTS idx_smart_summary_jobs_document_id ON public.smart_summary_jobs(document_id);
    CREATE INDEX IF NOT EXISTS idx_smart_summary_jobs_project_id ON public.smart_summary_jobs(project_id);
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Create RPC function to ensure smart_summaries table exists
CREATE OR REPLACE FUNCTION public.create_smart_summaries_if_not_exists()
RETURNS void AS $$
BEGIN
  -- Check if table exists and create it if it doesn't
  IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'smart_summaries') THEN
    CREATE TABLE public.smart_summaries (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      document_id UUID REFERENCES public.knowledge_bank_documents(id) ON DELETE CASCADE,
      bid_project_id UUID REFERENCES public.bid_projects(id) ON DELETE SET NULL,
      summary_data JSONB NOT NULL DEFAULT '{}'::jsonb,
      cleaned_text TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
    );
    
    -- Create an index for fast lookups
    CREATE INDEX IF NOT EXISTS idx_smart_summaries_document_id ON public.smart_summaries(document_id);
  END IF;
END;
$$ LANGUAGE plpgsql;
