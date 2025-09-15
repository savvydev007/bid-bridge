export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  popular?: boolean;
  description: string;
  features: {
    admins: number;
    users: number;
    bidMatches: number;
    analyzedRfps: number;
    completedProposals: string; // Changed from number to string to support "Unlimited"
    interactiveDashboard: boolean;
    companyBrandProfilePage: boolean;
    billingSubscription: boolean;
    aiChatbotSupport: boolean;
    businessCenter: boolean;
    teamSync: boolean;
    projectSync: boolean;
    vendorVault: boolean;
    documentEmailing: boolean;
    competitiveAwardSearching: boolean;
    smartSourceBidScout: boolean;
    taskTracker: boolean;
    chatMeet: boolean;
    riskManagementTool: boolean;
    cloudStorage: string;
  };
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    popular: false,
    description: 'Basic features to get started with bid management',
    features: {
      admins: 1,
      users: 0,
      bidMatches: 4,
      analyzedRfps: 2,
      completedProposals: 'Unlimited',
      interactiveDashboard: true,
      companyBrandProfilePage: true,
      billingSubscription: true,
      aiChatbotSupport: true,
      businessCenter: true,
      teamSync: true,
      projectSync: true,
      vendorVault: true,
      documentEmailing: true,
      competitiveAwardSearching: true,
      smartSourceBidScout: true,
      taskTracker: false,
      chatMeet: false,
      riskManagementTool: false,
      cloudStorage: '50MB'
    }
  },
  {
    id: 'starter',
    name: 'StarterBridge',
    price: 49,
    popular: false,
    description: 'Built for solopreneurs ready to get serious about bidding smarter and faster.',
    features: {
      admins: 1,
      users: 1,
      bidMatches: 10,
      analyzedRfps: 5,
      completedProposals: 'Unlimited',
      interactiveDashboard: true,
      companyBrandProfilePage: true,
      billingSubscription: true,
      aiChatbotSupport: true,
      businessCenter: true,
      teamSync: true,
      projectSync: true,
      vendorVault: true,
      documentEmailing: true,
      competitiveAwardSearching: true,
      smartSourceBidScout: true,
      taskTracker: true,
      chatMeet: false,
      riskManagementTool: false,
      cloudStorage: '100MB'
    }
  },
  {
    id: 'growth',
    name: 'GrowthBridge',
    price: 79,
    popular: true,
    description: 'Ideal for growing teams that need more matches and better proposal tools.',
    features: {
      admins: 1,
      users: 2,
      bidMatches: 20,
      analyzedRfps: 10,
      completedProposals: 'Unlimited',
      interactiveDashboard: true,
      companyBrandProfilePage: true,
      billingSubscription: true,
      aiChatbotSupport: true,
      businessCenter: true,
      teamSync: true,
      projectSync: true,
      vendorVault: true,
      documentEmailing: true,
      competitiveAwardSearching: true,
      smartSourceBidScout: true,
      taskTracker: true,
      chatMeet: false,
      riskManagementTool: false,
      cloudStorage: '150MB'
    }
  },
  {
    id: 'builder',
    name: 'BridgeBuilder',
    price: 129,
    popular: false,
    description: 'Perfect for businesses managing multiple bids that need speed and structure.',
    features: {
      admins: 1,
      users: 3,
      bidMatches: 30,
      analyzedRfps: 15,
      completedProposals: 'Unlimited',
      interactiveDashboard: true,
      companyBrandProfilePage: true,
      billingSubscription: true,
      aiChatbotSupport: true,
      businessCenter: true,
      teamSync: true,
      projectSync: true,
      vendorVault: true,
      documentEmailing: true,
      competitiveAwardSearching: true,
      smartSourceBidScout: true,
      taskTracker: true,
      chatMeet: true,
      riskManagementTool: false,
      cloudStorage: '200MB'
    }
  },
  {
    id: 'bidpro',
    name: 'BIDPro',
    price: 299,
    popular: false,
    description: 'Designed for seasoned vendors ready to scale their government contracting wins.',
    features: {
      admins: 1,
      users: 4,
      bidMatches: 50,
      analyzedRfps: 25,
      completedProposals: 'Unlimited',
      interactiveDashboard: true,
      companyBrandProfilePage: true,
      billingSubscription: true,
      aiChatbotSupport: true,
      businessCenter: true,
      teamSync: true,
      projectSync: true,
      vendorVault: true,
      documentEmailing: true,
      competitiveAwardSearching: true,
      smartSourceBidScout: true,
      taskTracker: true,
      chatMeet: true,
      riskManagementTool: true,
      cloudStorage: '300MB'
    }
  }
];
