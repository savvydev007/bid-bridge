
import React from 'react';
import { ChevronDown, ChevronUp, ExternalLink, FileText } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { formatCurrency } from '@/lib/utils';
import { AwardResult } from '../types';

interface ResultsTableProps {
  isLoading: boolean;
  results: AwardResult[];
  total: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  onSort?: (field: string) => void;
}

const ResultsTable: React.FC<ResultsTableProps> = ({ 
  isLoading, 
  results, 
  total, 
  sortField, 
  sortOrder, 
  onSort 
}) => {
  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (error) {
      console.error("Date formatting error:", error);
      return 'Invalid date';
    }
  };

  const openAwardDetails = (awardId: string) => {
    window.open(`https://www.usaspending.gov/award/${awardId}`, '_blank');
  };

  const SortableHeader = ({ field, children, className = '' }: { 
    field: string; 
    children: React.ReactNode; 
    className?: string;
  }) => {
    const isSorted = sortField === field;
    const isAsc = isSorted && sortOrder === 'asc';
    
    return (
      <TableHead className={`cursor-pointer hover:bg-gray-50 ${className}`} onClick={() => onSort?.(field)}>
        <div className="flex items-center gap-2">
          {children}
          {isSorted ? (
            isAsc ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
          ) : (
            <div className="h-4 w-4 opacity-0 group-hover:opacity-50">
              <ChevronDown className="h-4 w-4" />
            </div>
          )}
        </div>
      </TableHead>
    );
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="group">
            <SortableHeader field="agency">Award Details</SortableHeader>
            <SortableHeader field="recipient">Recipient</SortableHeader>
            <SortableHeader field="amount" className="text-right">Amount</SortableHeader>
            <SortableHeader field="startDate">Start Date</SortableHeader>
            <TableHead className="text-center">View</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array(5).fill(0).map((_, index) => (
              <TableRow key={index}>
                <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                <TableCell><Skeleton className="h-8 w-8 rounded-full mx-auto" /></TableCell>
              </TableRow>
            ))
          ) : (
            results.length > 0 ? (
              results.map((award: AwardResult) => (
                <TableRow key={award.internal_id || award.generated_internal_id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell className="font-medium">
                    <div className="font-semibold">{award["Awarding Agency"] || 'Unknown Agency'}</div>
                    <HoverCard>
                      <HoverCardTrigger>
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {award.Description ? 
                            (award.Description.length > 100 ? 
                              `${award.Description.substring(0, 100)}...` : 
                              award.Description) : 
                            'No description available'}
                        </div>
                      </HoverCardTrigger>
                      {award.Description && award.Description.length > 100 && (
                        <HoverCardContent className="w-80 text-sm">
                          {award.Description}
                        </HoverCardContent>
                      )}
                    </HoverCard>
                    <div className="text-xs text-gray-400">{award["Award ID"]}</div>
                  </TableCell>
                  <TableCell>
                    <div>{award["Recipient Name"] || 'Unknown Recipient'}</div>
                    <div className="text-xs text-gray-500">{award["Award Type"] || 'Unknown Type'}</div>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {formatCurrency(award["Award Amount"])}
                  </TableCell>
                  <TableCell>
                    {formatDate(award["Start Date"])}
                  </TableCell>
                  <TableCell className="text-center">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => openAwardDetails(award.generated_internal_id)}
                      title="View on USAspending.gov"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  <FileText className="h-10 w-10 mx-auto mb-2 opacity-30" />
                  <p>No award results found. Try adjusting your search criteria.</p>
                </TableCell>
              </TableRow>
            )
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ResultsTable;
