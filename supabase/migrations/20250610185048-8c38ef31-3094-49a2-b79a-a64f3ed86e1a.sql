
-- Step 1: Clean up conflicting RLS policies on smart_match_documents
DROP POLICY IF EXISTS "Allow test user full access" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can delete own documents" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can delete their own documents" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can insert own documents" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can insert their own documents" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can update own documents" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can update their own documents" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can view own documents" ON smart_match_documents;
DROP POLICY IF EXISTS "Users can view their own documents" ON smart_match_documents;

-- Step 2: Create a single, clean policy for authenticated users
CREATE POLICY "Users can manage their own documents" ON smart_match_documents
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
