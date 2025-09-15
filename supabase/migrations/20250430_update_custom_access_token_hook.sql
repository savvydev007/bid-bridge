-- Update the custom_access_token_hook function to include acc_number
CREATE OR REPLACE FUNCTION public.custom_access_token_hook(event jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
declare
  claims jsonb;
  user_data jsonb;
begin
  -- Get user data from either user_profiles or organization_users using COALESCE
  select 
    COALESCE(
      (select jsonb_build_object(
        'role', 'admin',
        'acc_number', up.acc_number
      )
      from public.user_profiles up
      where up.user_id = (event->>'user_id')::uuid),
      (select jsonb_build_object(
        'role', 'user',
        'acc_number', ou.acc_number
      )
      from public.organization_users ou
      where ou.user_id = (event->>'user_id')::uuid)
    ) into user_data;

  -- Set up claims with role and acc_number
  claims := coalesce(event->'claims', '{}'::jsonb);
  claims := claims || jsonb_build_object(
    'user_role', user_data->>'role',
    'acc_number', coalesce(user_data->>'acc_number', '0000000')
  );

  return jsonb_set(event, '{claims}', claims);
end;
$$; 