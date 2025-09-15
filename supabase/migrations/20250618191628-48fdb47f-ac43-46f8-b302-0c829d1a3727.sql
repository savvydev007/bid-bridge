
-- Update the profile-pictures bucket to have a 3MB file size limit
UPDATE storage.buckets 
SET file_size_limit = 3145728 
WHERE id = 'profile-pictures';

-- If the bucket doesn't exist, create it with the 3MB limit
INSERT INTO storage.buckets (id, name, public, file_size_limit)
SELECT 'profile-pictures', 'profile-pictures', true, 3145728
WHERE NOT EXISTS (SELECT 1 FROM storage.buckets WHERE id = 'profile-pictures');
