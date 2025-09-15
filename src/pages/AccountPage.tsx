
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { useLocation } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import PersonalInfoSection from '@/components/account/personal-info';
import SecuritySection from '@/components/account/SecuritySection';
import AccountStatusSection from '@/components/account/AccountStatusSection';
import UserManagementSection from '@/components/account/UserManagementSection';

const AccountPage = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('personal'); // Changed default from 'security' to 'personal'

  // Set active tab from navigation state if provided
  useEffect(() => {
    if (location.state && location.state.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-[#004aad] mb-6">Administrator Account Settings</h1>
        
        <Tabs defaultValue={activeTab} value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="personal">Admin Information</TabsTrigger>
            <TabsTrigger value="security">Security &amp; Login</TabsTrigger>
            <TabsTrigger value="status">Account Status</TabsTrigger>
            <TabsTrigger value="users">User Management</TabsTrigger>
          </TabsList>
          
          <Card className="p-6">
            <TabsContent value="personal">
              <PersonalInfoSection user={user} />
            </TabsContent>
            
            <TabsContent value="security">
              <SecuritySection />
            </TabsContent>
            
            <TabsContent value="status">
              <AccountStatusSection user={user} />
            </TabsContent>
            
            <TabsContent value="users">
              <UserManagementSection />
            </TabsContent>
          </Card>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default AccountPage;
