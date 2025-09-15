
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Mail } from 'lucide-react';
import { VendorVaultDocuments } from './VendorVaultDocuments';
import EmailActivityTab from './EmailActivityTab';

const VendorVault: React.FC = () => {
  const [activeTab, setActiveTab] = useState('documents');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-2 mb-8">
        <h1 className="text-3xl font-bold text-[#004aad]">VendorVault</h1>
        <p className="text-gray-600">
          Manage your documents and track email sharing activity
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="documents" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Documents
          </TabsTrigger>
          <TabsTrigger value="email-activity" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Email Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="documents">
          <VendorVaultDocuments />
        </TabsContent>

        <TabsContent value="email-activity">
          <EmailActivityTab />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VendorVault;
