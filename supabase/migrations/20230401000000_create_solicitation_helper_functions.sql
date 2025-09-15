
-- Create a function to get solicitation details by project ID
CREATE OR REPLACE FUNCTION get_solicitation_details_by_project(p_project_id UUID)
RETURNS TABLE (
  id UUID,
  project_id UUID,
  document_id UUID,
  details JSONB,
  created_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT sd.id, sd.project_id, sd.document_id, sd.details, sd.created_at, sd.updated_at
  FROM solicitation_details sd
  WHERE sd.project_id = p_project_id
  LIMIT 1;
END;
$$;

-- Create a function to upsert solicitation details
CREATE OR REPLACE FUNCTION upsert_solicitation_details(
  p_project_id UUID,
  p_document_id UUID,
  p_details JSONB
)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO solicitation_details (project_id, document_id, details, created_at)
  VALUES (p_project_id, p_document_id, p_details, now())
  ON CONFLICT (project_id, document_id) 
  DO UPDATE SET 
    details = p_details,
    updated_at = now();
EXCEPTION
  WHEN unique_violation THEN
    -- If we get a unique violation, someone else inserted at the same time.
    -- Just update in that case.
    UPDATE solicitation_details 
    SET details = p_details, updated_at = now()
    WHERE project_id = p_project_id AND document_id = p_document_id;
END;
$$;
