
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
  isEnterprise?: boolean;
}

export interface SubscriptionLimits {
  projectsLimit: number;
  projectsUsed: number;
  uploadsLimit: number;
  uploadsUsed: number;
}

export interface BillingStatus {
  subscriptionPlan: string;
  renewalDate: string;
  billingCycle: 'monthly' | 'annual';
  trialEndDate?: string;
  isInTrial?: boolean;
}

export interface Plan {
  name: string;
  price: number;
  billingCycle: string;
  nextBillingDate: string;
  status: string;
  uploads: string;
  users: number;
}

export interface AccountInfo {
  id?: string;
  account_id?: string;
  user_id?: string;
  subscription_plan?: string;
  subscription_start_date?: string;
  subscription_end_date?: string;
  uploads_used?: number;
  uploads_limit?: number;
  created_at?: string;
}

export interface BillingHistoryItem {
  id: string;
  date: string;
  amount: string;
  status: string;
}

export interface PaymentMethod {
  id: string;
  last4: string;
  brand: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}
