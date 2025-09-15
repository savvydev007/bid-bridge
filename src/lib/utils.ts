
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};

export const formatCurrency = (value: string | number): string => {
  // Handle both string and number inputs
  let numericValue: number;
  
  if (typeof value === 'string') {
    // Remove all non-numeric characters except decimal point
    const cleanValue = value.replace(/[^\d.]/g, '');
    numericValue = parseFloat(cleanValue);
  } else {
    numericValue = value;
  }
  
  // Handle empty string or invalid number
  if (isNaN(numericValue)) return '';
  
  // Format as currency
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numericValue);
};

export const parseCurrencyValue = (formattedValue: string): string => {
  // Extract numeric value from formatted currency and return as string
  const numericValue = formattedValue.replace(/[^\d]/g, '');
  return numericValue;
};

export const truncateText = (text: string, maxLength: number = 50): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
