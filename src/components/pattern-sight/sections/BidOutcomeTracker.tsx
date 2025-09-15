import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, XCircle, DollarSign, Calendar, Building, Clock, FileText, Tag, Users, Eye, Edit, Trash } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BidOutcome } from '../PatternSight';
import { formatCurrency } from '@/lib/utils';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
interface BidOutcomeTrackerProps {
  outcomes: BidOutcome[];
  onEdit?: (outcome: BidOutcome) => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}
const BidOutcomeTracker: React.FC<BidOutcomeTrackerProps> = ({
  outcomes = [],
  onEdit,
  onDelete,
  showActions = true
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Paginated outcomes
  const paginatedOutcomes = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return outcomes.slice(startIndex, endIndex);
  }, [outcomes, currentPage, itemsPerPage]);
  const totalPages = Math.ceil(outcomes.length / itemsPerPage);
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };
  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({
        length: totalPages
      }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    if (currentPage >= totalPages - 2) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'win':
        return 'bg-[#FFF8E0] text-[#8A6D00] border-[#FFE066]';
      case 'loss':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'pending':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };
  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'win':
        return 'Awarded';
      case 'loss':
        return 'Lost';
      case 'pending':
        return 'Pending';
      default:
        return status;
    }
  };
  const formatCurrencyValue = (amount: number, projectData?: any) => {
    if (!amount || amount === 0) return '';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };
  const getAmountLabel = (bid: any) => {
    if (bid.status === 'win' && bid.projectData?.awardedAmount) {
      return 'Awarded';
    }
    return 'Estimated';
  };
  return <Card className="border border-gray-200 shadow-md bg-white hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="bg-gradient-to-r from-[#f8f9fa] to-[#e9ecef] border-b border-gray-100">
        <CardTitle className="text-xl text-[#004aad] flex items-center">
          <span className="bg-[#ffd700]/20 p-2 rounded-full mr-3">
            <Trophy className="h-5 w-5 text-[#004aad]" />
          </span>
          Bid Outcome Tracker
        </CardTitle>
        <CardDescription className="text-gray-600">
          Track your bid outcomes and view performance metrics
        </CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        {/* Pagination Controls - Top */}
        {outcomes.length > 0 && <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Items per page:</span>
              <select value={itemsPerPage} onChange={e => {
            setItemsPerPage(Number(e.target.value));
            setCurrentPage(1);
          }} className="border border-gray-300 rounded px-2 py-1 text-sm">
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
            <div className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, outcomes.length)} of {outcomes.length} entries
            </div>
          </div>}

        {!outcomes || outcomes.length === 0 ? <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
            <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
              <Trophy className="h-8 w-8 text-gray-400" />
            </div>
            <p className="font-medium">No projects recorded yet</p>
            <p className="text-sm mt-1">Create your first project in ProjectSync to get started</p>
          </div> : <div className="space-y-4">
            {paginatedOutcomes.map(bid => <div key={bid.id} data-bid-id={bid.id} className="border rounded-lg shadow-sm bg-white hover:shadow-md transition-all duration-200 p-4">
                <div className="flex items-start justify-between">
                  {/* Left Section - Project Info */}
                  <div className="flex-1 space-y-3">
                    {/* Title and Solicitation */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-[#004aad] text-lg text-left">{bid.title}</h3>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <FileText className="w-4 h-4 mr-1" />
                          <span>Sol.#: {bid.id || 'N/A'}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`px-3 py-1 text-sm font-medium border ${getStatusColor(bid.status)}`}>
                          {getStatusLabel(bid.status)}
                        </Badge>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {bid.projectData?.bidType || 'RFP'}
                        </span>
                      </div>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {/* Agency */}
                      <div className="flex items-center text-sm">
                        <Building className="w-4 h-4 mr-2 text-gray-500" />
                        <div>
                          <div className="font-medium text-gray-900">{bid.agency}</div>
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="flex items-center text-sm">
                        <DollarSign className="w-4 h-4 mr-2 text-green-600" />
                        <div>
                          <div className="font-bold text-green-600 text-lg">
                            {formatCurrencyValue(bid.amount, bid.projectData)}
                          </div>
                          <div className="text-xs text-gray-500">{getAmountLabel(bid)}</div>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="flex items-center text-sm">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <div>
                          <div className="font-medium">
                            {new Date(bid.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: '2-digit',
                        year: 'numeric'
                      })}
                          </div>
                          <div className="text-xs text-gray-500">Due Date</div>
                        </div>
                      </div>

                      {/* Team Members & Funding */}
                      <div className="flex items-center text-sm">
                        <div className="flex flex-col">
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-2 text-gray-500" />
                            <span className="font-medium">
                              {bid.projectData?.assignedTeamMembers?.length || 0} member(s)
                            </span>
                          </div>
                          {bid.projectData?.fundingSource && <div className="text-xs text-gray-500 ml-6">
                              {bid.projectData.fundingSource}
                            </div>}
                        </div>
                      </div>
                    </div>

                    {/* Tags Section */}
                    {bid.projectData?.tags && bid.projectData.tags.length > 0 && <div className="flex items-center space-x-2 text-sm">
                        <div className="flex flex-wrap gap-1">
                          {bid.projectData.tags.slice(0, 3).map((tag, index) => <Badge key={index} variant="secondary" className="text-xs bg-gray-100 text-gray-700">
                              {tag}
                            </Badge>)}
                          {bid.projectData.tags.length > 3 && <span className="text-gray-500 text-xs">+{bid.projectData.tags.length - 3}</span>}
                        </div>
                      </div>}
                  </div>

                  {/* Right Section - Action Buttons */}
                  {showActions && <div className="flex items-center space-x-2 ml-4">
                      <button className="p-2 text-gray-500 hover:text-[#004aad] hover:bg-gray-100 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-[#004aad] hover:bg-gray-100 rounded-lg transition-colors" onClick={() => onEdit && onEdit(bid)}>
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" onClick={() => onDelete && onDelete(bid.id)}>
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>}
                </div>
              </div>)}
          </div>}

        {/* Pagination Controls - Bottom */}
        {outcomes.length > 0 && totalPages > 1 && <div className="mt-4">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious onClick={() => handlePageChange(currentPage - 1)} className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"} aria-disabled={currentPage === 1} />
                </PaginationItem>
                
                {getPageNumbers().map((page, index) => <PaginationItem key={index}>
                    {page === '...' ? <PaginationEllipsis /> : <PaginationLink isActive={page === currentPage} onClick={() => handlePageChange(page as number)} className="cursor-pointer">
                        {page}
                      </PaginationLink>}
                  </PaginationItem>)}
                
                <PaginationItem>
                  <PaginationNext onClick={() => handlePageChange(currentPage + 1)} className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"} aria-disabled={currentPage === totalPages} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>}
      </CardContent>
    </Card>;
};
export default BidOutcomeTracker;