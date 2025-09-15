import React from 'react';
import { Search, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
interface KnowledgeHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}
const KnowledgeHeader: React.FC<KnowledgeHeaderProps> = ({
  searchQuery,
  setSearchQuery
}) => {
  return <div className="flex flex-col md:flex-row justify-between items-start gap-4">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-[#004aad]">Knowledge Repository</h2>
        <p className="text-gray-600 text-sm">Store and organize your risk scenarios, templates, and insights</p>
      </div>
      
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="relative flex-1 md:w-80">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input placeholder="Search knowledge base..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="pl-10" />
        </div>
        
      </div>
    </div>;
};
export default KnowledgeHeader;