
import React from 'react';
import BidNavigator from './BidNavigator';
import { ScrollArea } from '@/components/ui/scroll-area';

const BidNavigatorContent: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 main-content">
      <ScrollArea className="h-[calc(100vh-150px)]">
        <BidNavigator />
      </ScrollArea>
    </div>
  );
};

export default BidNavigatorContent;
