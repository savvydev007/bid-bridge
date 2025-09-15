
-- Create vendor_vault storage bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public, file_size_limit)
SELECT 'vendor_vault', 'vendor_vault', true, 52428800
WHERE NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'vendor_vault');

-- Set public policy for the vendor_vault bucket
CREATE POLICY IF NOT EXISTS "Authenticated users can upload files" 
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'vendor_vault');

CREATE POLICY IF NOT EXISTS "Authenticated users can update their files" 
ON storage.objects FOR UPDATE 
TO authenticated 
USING (bucket_id = 'vendor_vault' AND auth.uid() = owner);

CREATE POLICY IF NOT EXISTS "Authenticated users can delete their files" 
ON storage.objects FOR DELETE 
TO authenticated 
USING (bucket_id = 'vendor_vault' AND auth.uid() = owner);

CREATE POLICY IF NOT EXISTS "Anyone can read from vendor_vault" 
ON storage.objects FOR SELECT 
TO public 
USING (bucket_id = 'vendor_vault');

-- Ensure vendor_documents table has proper Row Level Security
ALTER TABLE IF EXISTS public.vendor_documents ENABLE ROW LEVEL SECURITY;

-- Create RLS policies if they don't exist
DO $$
BEGIN
    -- Check if insert policy exists and create if not
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_policies 
        WHERE tablename = 'vendor_documents' 
        AND policyname = 'Users can insert their own documents'
    ) THEN
        CREATE POLICY "Users can insert their own documents" 
        ON public.vendor_documents FOR INSERT 
        WITH CHECK (auth.uid() = user_id);
    END IF;

    -- Check if select policy exists and create if not
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_policies 
        WHERE tablename = 'vendor_documents' 
        AND policyname = 'Users can view their own documents'
    ) THEN
        CREATE POLICY "Users can view their own documents" 
        ON public.vendor_documents FOR SELECT 
        USING (auth.uid() = user_id);
    END IF;

    -- Check if update policy exists and create if not
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_policies 
        WHERE tablename = 'vendor_documents' 
        AND policyname = 'Users can update their own documents'
    ) THEN
        CREATE POLICY "Users can update their own documents" 
        ON public.vendor_documents FOR UPDATE 
        USING (auth.uid() = user_id);
    END IF;

    -- Check if delete policy exists and create if not
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_policies 
        WHERE tablename = 'vendor_documents' 
        AND policyname = 'Users can delete their own documents'
    ) THEN
        CREATE POLICY "Users can delete their own documents" 
        ON public.vendor_documents FOR DELETE 
        USING (auth.uid() = user_id);
    END IF;
END$$;
