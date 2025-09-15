
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Toaster as ShadcnToaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/auth-context';
import AuthGuard from '@/components/AuthGuard';
import './App.css';
import { AppProviders } from './providers/app-providers';

// Import your available pages
import SignInPage from '@/pages/SignInPage';
import SignUpPage from '@/pages/SignUpPage';
import ResetPasswordPage from '@/pages/ResetPasswordPage';
import VerifyEmailPage from '@/pages/auth/VerifyEmailPage';
import DashboardPage from '@/pages/DashboardPage';
import AccountPage from '@/pages/AccountPage';
import BillingPage from '@/pages/BillingPage';
import BusinessDetailsPage from '@/pages/BusinessDetailsPage';
import RiskShieldPage from '@/pages/RiskShieldPage';
import SmartMatchPage from '@/pages/SmartMatchPage';
import SmartStartPage from '@/pages/SmartStartPage';
import TeamSyncPage from '@/pages/TeamSyncPage';
import ProjectSyncPage from '@/pages/ProjectSyncPage';
import BidNavigatorPage from '@/pages/BidNavigatorPage';
import ProBriefBuilderPage from '@/pages/ProBriefBuilderPage';
import SmartSourcePage from '@/pages/SmartSourcePage';
import VendorVaultPage from '@/pages/VendorVaultPage';
import BID360SearchPage from '@/pages/BID360SearchPage';
import CollabHubPage from '@/pages/CollabHubPage';
import TaskTrackerPage from '@/components/task-tracker/TaskTrackerPage';
import HelpTicketPage from '@/pages/HelpTicketPage';
import IntegrationsPage from '@/pages/IntegrationsPage';
import PreferencesPage from '@/pages/PreferencesPage';
import PrivacyPolicyPage from '@/pages/PrivacyPolicyPage';
import TermsOfServicePage from '@/pages/TermsOfServicePage';
import ProductsServicesPage from '@/pages/ProductsServicesPage';
import LearningLibraryPage from '@/pages/LearningLibraryPage';
import Index from './pages/Index';
import PricingPage from './pages/PricingPage';
import DocumentTypesPage from './pages/DocumentTypesPage';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <AppProviders>
        <AuthProvider>
          <Toaster position="top-right" richColors closeButton />
          <ShadcnToaster />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/products-services" element={<ProductsServicesPage />} />
            <Route path="/learning-library" element={<LearningLibraryPage />} />
            <Route path="/document-types" element={<DocumentTypesPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={<AuthGuard requiredAuth><DashboardPage /></AuthGuard>} />
            <Route path="/account" element={<AuthGuard requiredAuth><AccountPage /></AuthGuard>} />
            <Route path="/billing" element={<AuthGuard requiredAuth><BillingPage /></AuthGuard>} />
            <Route path="/preferences" element={<AuthGuard requiredAuth><PreferencesPage /></AuthGuard>} />
            <Route path="/business" element={<AuthGuard requiredAuth><BusinessDetailsPage /></AuthGuard>} />
            <Route path="/business-details" element={<AuthGuard requiredAuth><BusinessDetailsPage /></AuthGuard>} />
            <Route path="/risk-shield" element={<AuthGuard requiredAuth><RiskShieldPage /></AuthGuard>} />
            <Route path="/smart-source" element={<AuthGuard requiredAuth><SmartSourcePage /></AuthGuard>} />
            <Route path="/smart-match" element={<AuthGuard requiredAuth><SmartMatchPage /></AuthGuard>} />
            <Route path="/smart-source/match" element={<AuthGuard requiredAuth><SmartMatchPage /></AuthGuard>} />
            <Route path="/smart-start" element={<AuthGuard requiredAuth><SmartStartPage /></AuthGuard>} />
            <Route path="/team-sync" element={<AuthGuard requiredAuth><TeamSyncPage /></AuthGuard>} />
            <Route path="/business-details/team-sync" element={<AuthGuard requiredAuth><TeamSyncPage /></AuthGuard>} />
            <Route path="/project-sync" element={<AuthGuard requiredAuth><ProjectSyncPage /></AuthGuard>} />
            <Route path="/business-details/project-sync" element={<AuthGuard requiredAuth><ProjectSyncPage /></AuthGuard>} />
            <Route path="/bid-navigator" element={<AuthGuard requiredAuth><BidNavigatorPage /></AuthGuard>} />
            <Route path="/brief-builder" element={<AuthGuard requiredAuth><ProBriefBuilderPage /></AuthGuard>} />
            <Route path="/bid360-search" element={<AuthGuard requiredAuth><BID360SearchPage /></AuthGuard>} />
            <Route path="/vendor-vault" element={<AuthGuard requiredAuth><VendorVaultPage /></AuthGuard>} />
            <Route path="/collab-hub" element={<AuthGuard requiredAuth><CollabHubPage /></AuthGuard>} />
            <Route path="/task-tracker" element={<AuthGuard requiredAuth><TaskTrackerPage /></AuthGuard>} />
            <Route path="/help-ticket" element={<AuthGuard requiredAuth><HelpTicketPage /></AuthGuard>} />
            <Route path="/integrations" element={<AuthGuard requiredAuth><IntegrationsPage /></AuthGuard>} />
            
            {/* Catch all for 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </AppProviders>
    </Router>
  );
}

export default App;
