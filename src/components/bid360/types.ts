
// Define the types for the award search functionality

export type AwardSearchParams = {
  keyword?: string;
  award_type_codes?: string[];
  awarding_agency_name?: string;
  funding_agency_name?: string;
  award_amounts?: {
    lower_bound?: number;
    upper_bound?: number;
  };
  time_period?: {
    start_date: string;
    end_date: string;
  };
  place_of_performance?: string;
  recipient_type?: string;
  naics_code?: string;
  sort?: string;
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
};

export type AwardResult = {
  internal_id?: string;
  generated_internal_id: string;
  "Award ID"?: string;
  "Recipient Name"?: string;
  "Award Amount"?: number;
  "Awarding Agency"?: string;
  "Award Type"?: string;
  Description?: string;
  "Start Date"?: string;
  "End Date"?: string;
  "Last Modified Date"?: string;
  "Award Date"?: string;
  [key: string]: any;
};

export type AwardSearchResponse = {
  results: AwardResult[];
  page_metadata: {
    page: number;
    next: number | null;
    previous: number | null;
    hasNext: boolean;
    hasPrevious: boolean;
  };
  total: number;
  searchParams?: AwardSearchParams; // Added to store the search parameters
  messages?: string[]; // Added to handle API messages/warnings
};

// Award type groups for the USAspending.gov API
export const awardTypeGroups = {
  all: { label: "All Award Types", codes: [] },
  contracts: { 
    label: "Contracts", 
    codes: ["A", "B", "C", "D"] 
  },
  loans: { 
    label: "Loans", 
    codes: ["07", "08"] 
  },
  idvs: { 
    label: "IDVs (Indefinite Delivery Vehicles)", 
    codes: ["IDV_A", "IDV_B", "IDV_B_A", "IDV_B_B", "IDV_B_C", "IDV_C", "IDV_D", "IDV_E"] 
  },
  grants: { 
    label: "Grants", 
    codes: ["02", "03", "04", "05"] 
  },
  direct_payments: { 
    label: "Direct Payments", 
    codes: ["09", "11", "-1"] 
  },
  other_financial_assistance: { 
    label: "Other Financial Assistance", 
    codes: ["06", "10"] 
  },
};

// Updated type definition for award type options to include isGroupHeader
export type AwardTypeOption = {
  value: string;
  label: string;
  group?: string | boolean;
  isGroupHeader?: boolean;
};

// Award type options for dropdown
export const awardTypeOptions: AwardTypeOption[] = [
  { value: "all", label: "All Award Types" },
  { value: "contracts", label: "Contracts", group: true, isGroupHeader: true },
  { value: "A", label: "BPA Call", group: "contracts" },
  { value: "B", label: "Purchase Order", group: "contracts" },
  { value: "C", label: "Delivery Order", group: "contracts" },
  { value: "D", label: "Definitive Contract", group: "contracts" },
  { value: "grants", label: "Grants", group: true, isGroupHeader: true },
  { value: "02", label: "Block Grants", group: "grants" },
  { value: "03", label: "Formula Grants", group: "grants" },
  { value: "04", label: "Project Grants", group: "grants" },
  { value: "05", label: "Cooperative Agreements", group: "grants" },
  { value: "direct_payments", label: "Direct Payments", group: true, isGroupHeader: true },
  { value: "09", label: "Insurance", group: "direct_payments" },
  { value: "10", label: "Direct Payments with Unrestricted Use", group: "other_financial_assistance" },
  { value: "06", label: "Direct Payments for Specified Use", group: "other_financial_assistance" },
  { value: "11", label: "Other Financial Assistance", group: "direct_payments" },
  { value: "loans", label: "Loans", group: true, isGroupHeader: true },
  { value: "07", label: "Direct Loan", group: "loans" },
  { value: "08", label: "Guaranteed/Insured Loan", group: "loans" },
  { value: "idvs", label: "IDVs", group: true, isGroupHeader: true },
  { value: "IDV_A", label: "Government-Wide Acquisition Contract", group: "idvs" },
  { value: "IDV_B", label: "Multi-Agency Contract", group: "idvs" },
  { value: "IDV_B_A", label: "IDC Requirements", group: "idvs" },
  { value: "IDV_B_B", label: "IDC Indefinite Quantity", group: "idvs" },
  { value: "IDV_B_C", label: "IDC Definite Quantity", group: "idvs" },
  { value: "IDV_C", label: "Federal Supply Schedule", group: "idvs" },
  { value: "IDV_D", label: "Basic Ordering Agreement", group: "idvs" },
  { value: "IDV_E", label: "Blanket Purchase Agreement", group: "idvs" },
];

// Helper function to get award type codes for a specific group
export const getAwardTypeCodes = (group: string): string[] => {
  if (group === 'all') {
    // For "all", return the contracts group by default
    return awardTypeGroups.contracts.codes;
  }
  
  // Check if this is a group
  if (awardTypeGroups[group as keyof typeof awardTypeGroups]) {
    return awardTypeGroups[group as keyof typeof awardTypeGroups].codes;
  }
  
  // If it's a specific code, find which group it belongs to
  for (const [groupKey, groupData] of Object.entries(awardTypeGroups)) {
    if (groupData.codes.includes(group)) {
      return [group]; // Return just this code as an array
    }
  }
  
  return []; // Default empty array if no match
};

// Find which group an award type code belongs to
export const getAwardTypeGroup = (code: string): string => {
  for (const [groupKey, groupData] of Object.entries(awardTypeGroups)) {
    if (groupData.codes.includes(code)) {
      return groupKey;
    }
  }
  return 'unknown';
};

// Recipient type options for dropdown
export const recipientTypeOptions = [
  { value: "small_business", label: "Small Business" },
  { value: "woman_owned", label: "Woman-Owned Business" },
  { value: "veteran_owned", label: "Veteran-Owned Business" },
  { value: "service_disabled_veteran_owned", label: "Service-Disabled Veteran-Owned" },
  { value: "disadvantaged_business", label: "Disadvantaged Business" },
  { value: "minority_owned", label: "Minority-Owned Business" },
  { value: "foreign_owned", label: "Foreign-Owned Business" },
  { value: "tribal", label: "Tribal-Owned Business" },
];

// Sort options for dropdown
export const sortOptions = [
  { value: "Award Amount", label: "Award Amount" },
  { value: "Start Date", label: "Start Date" },
  { value: "End Date", label: "End Date" },
  { value: "Award Date", label: "Award Date" },
  { value: "Awarding Agency", label: "Awarding Agency" },
  { value: "Recipient Name", label: "Recipient Name" },
];
