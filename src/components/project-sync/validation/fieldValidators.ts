
import { z } from 'zod';

// Custom validation functions for form fields
export const validateProjectName = (value: string) => {
  if (!value.trim()) return "Project name is required";
  if (value.length < 3) return "Project name must be at least 3 characters";
  if (value.length > 100) return "Project name must be less than 100 characters";
  if (!/^[a-zA-Z0-9\s\-_.,&()]+$/.test(value)) {
    return "Project name contains invalid characters. Only letters, numbers, spaces, and basic punctuation are allowed";
  }
  return null;
};

export const validateEmail = (value?: string) => {
  if (!value) return null; // Optional field
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return "Please enter a valid email address (e.g., name@domain.com)";
  }
  return null;
};

export const validatePhone = (value?: string) => {
  if (!value) return null; // Optional field
  const phoneRegex = /^[\d\s\-\(\)\+\.]{10,}$/;
  if (!phoneRegex.test(value)) {
    return "Please enter a valid phone number (e.g., (555) 123-4567 or +1-555-123-4567)";
  }
  return null;
};

export const validateUrl = (value?: string) => {
  if (!value) return null; // Optional field
  try {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) {
      return "URL must start with http:// or https://";
    }
    return null;
  } catch {
    return "Please enter a valid URL (e.g., https://portal.gov or http://example.com)";
  }
};

export const validateCurrency = (value?: string) => {
  if (!value) return null; // Optional field
  const currencyRegex = /^[\$]?[\d,]+(\.\d{2})?$|^[\d,]+(\.\d{2})?\s*-\s*[\$]?[\d,]+(\.\d{2})?$/;
  if (!currencyRegex.test(value)) {
    return "Please enter a valid amount (e.g., $50,000 or 100,000 - 200,000)";
  }
  return null;
};

export const validateTextLength = (value?: string, maxLength = 500) => {
  if (!value) return null;
  if (value.length > maxLength) {
    return `Text must be less than ${maxLength} characters (current: ${value.length})`;
  }
  return null;
};

export const validateSolicitationId = (value?: string) => {
  if (!value) return null; // Optional field
  if (!/^[a-zA-Z0-9\-_]+$/.test(value)) {
    return "Solicitation ID can only contain letters, numbers, hyphens, and underscores";
  }
  return null;
};

export const validateAgencyName = (value?: string) => {
  if (!value) return null; // Optional field
  if (!/^[a-zA-Z0-9\s\-_.,&()]+$/.test(value)) {
    return "Agency name contains invalid characters. Only letters, numbers, spaces, and basic punctuation are allowed";
  }
  return null;
};
