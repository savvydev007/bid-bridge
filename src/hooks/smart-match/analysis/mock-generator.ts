
import { SmartMatchDocument } from '../types';
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { MockDataOptions, SmartMatchResult } from './types';

// This file is no longer used - mock data generation has been removed
// All analysis now uses real document content via AWS Bedrock Claude API

export const generateMockResult = (
  profile: SmartMatchProfile,
  document: SmartMatchDocument,
  options?: MockDataOptions
): SmartMatchResult => {
  throw new Error('Mock data generation is no longer supported. Use real document analysis only.');
};
