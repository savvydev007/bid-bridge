
// Maximum file size (20MB)
export const MAX_FILE_SIZE = 20 * 1024 * 1024;

// Allowed file types
export const ALLOWED_FILE_TYPES = ['pdf', 'docx', 'doc', 'txt', 'rtf', 'csv', 'xlsx', 'xls', 'ppt', 'pptx'];

/**
 * Validates file size against the maximum allowed size
 */
export const validateFileSize = (fileSize: number): boolean => {
  return fileSize <= MAX_FILE_SIZE;
};

/**
 * Validates file type against allowed types
 */
export const validateFileType = (fileName: string): boolean => {
  const extension = fileName.split('.').pop()?.toLowerCase() || '';
  return ALLOWED_FILE_TYPES.includes(extension);
};

/**
 * Validates both file size and type
 */
export const validateFile = (file: File): { valid: boolean; error?: string } => {
  if (!validateFileSize(file.size)) {
    return {
      valid: false,
      error: `File size exceeds the maximum allowed size (${MAX_FILE_SIZE / (1024 * 1024)}MB)`
    };
  }

  if (!validateFileType(file.name)) {
    return {
      valid: false,
      error: `File type not supported. Allowed types: ${ALLOWED_FILE_TYPES.join(', ')}`
    };
  }

  return { valid: true };
};
