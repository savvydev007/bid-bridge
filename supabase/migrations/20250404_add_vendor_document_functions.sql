
-- Create function to fetch vendor documents
CREATE OR REPLACE FUNCTION public.get_vendor_documents()
RETURNS TABLE (
  id UUID,
  name TEXT,
  type TEXT,
  description TEXT,
  file_url TEXT,
  file_name TEXT,
  file_size INTEGER,
  file_type TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE
) LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  RETURN QUERY
  SELECT 
    vd.id,
    vd.name,
    vd.type,
    vd.description,
    vd.file_url,
    vd.file_name,
    vd.file_size,
    vd.file_type,
    vd.uploaded_at
  FROM 
    public.vendor_documents vd
  WHERE 
    vd.user_id = auth.uid()
  ORDER BY 
    vd.uploaded_at DESC;
END;
$$;

-- Create function to fetch a single vendor document by id
CREATE OR REPLACE FUNCTION public.get_vendor_document_by_id(p_id UUID)
RETURNS TABLE (
  id UUID,
  name TEXT,
  type TEXT,
  description TEXT,
  file_url TEXT,
  file_name TEXT,
  file_size INTEGER,
  file_type TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE
) LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  RETURN QUERY
  SELECT 
    vd.id,
    vd.name,
    vd.type,
    vd.description,
    vd.file_url,
    vd.file_name,
    vd.file_size,
    vd.file_type,
    vd.uploaded_at
  FROM 
    public.vendor_documents vd
  WHERE 
    vd.id = p_id AND vd.user_id = auth.uid();
END;
$$;

-- Create function to insert a vendor document
CREATE OR REPLACE FUNCTION public.insert_vendor_document(
  p_user_id UUID,
  p_name TEXT,
  p_type TEXT,
  p_description TEXT,
  p_file_url TEXT,
  p_file_name TEXT,
  p_file_size INTEGER,
  p_file_type TEXT
) 
RETURNS UUID LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  v_id UUID;
BEGIN
  INSERT INTO public.vendor_documents(
    user_id,
    name,
    type,
    description,
    file_url,
    file_name,
    file_size,
    file_type
  ) VALUES (
    p_user_id,
    p_name,
    p_type,
    p_description,
    p_file_url,
    p_file_name,
    p_file_size,
    p_file_type
  )
  RETURNING id INTO v_id;
  
  RETURN v_id;
END;
$$;

-- Create function to update a vendor document
CREATE OR REPLACE FUNCTION public.update_vendor_document(
  p_id UUID,
  p_name TEXT,
  p_type TEXT,
  p_description TEXT
) 
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  UPDATE public.vendor_documents
  SET 
    name = COALESCE(p_name, name),
    type = COALESCE(p_type, type),
    description = p_description
  WHERE 
    id = p_id AND user_id = auth.uid();
END;
$$;

-- Create function to delete a vendor document
CREATE OR REPLACE FUNCTION public.delete_vendor_document(p_id UUID) 
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  DELETE FROM public.vendor_documents
  WHERE id = p_id AND user_id = auth.uid();
END;
$$;

-- Grant execute permissions on functions
GRANT EXECUTE ON FUNCTION public.get_vendor_documents() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_vendor_document_by_id(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.insert_vendor_document(UUID, TEXT, TEXT, TEXT, TEXT, TEXT, INTEGER, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_vendor_document(UUID, TEXT, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.delete_vendor_document(UUID) TO authenticated;
