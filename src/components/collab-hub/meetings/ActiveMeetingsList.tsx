
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Users, Video, MoreVertical, UserPlus, Trash2, Share, Edit, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Meeting } from '@/hooks/meetings/useMeetings';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import EditMeetingDialog from './EditMeetingDialog';
import InviteToMeetingDialog from './InviteToMeetingDialog';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface ActiveMeetingsListProps {
  activeMeetings: Meeting[];
  onJoinMeeting: (meetingId: string) => void;
  onEndMeeting: (meetingId: string) => Promise<void>;
  onDeleteMeeting: (meetingId: string) => Promise<void>;
}

const ActiveMeetingsList: React.FC<ActiveMeetingsListProps> = ({ 
  activeMeetings, 
  onJoinMeeting, 
  onEndMeeting, 
  onDeleteMeeting 
}) => {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [meetingToDelete, setMeetingToDelete] = useState<Meeting | null>(null);
  const [meetingToEdit, setMeetingToEdit] = useState<Meeting | null>(null);
  const [meetingToInvite, setMeetingToInvite] = useState<Meeting | null>(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Calculate pagination
  const totalPages = Math.ceil(activeMeetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedMeetings = activeMeetings.slice(startIndex, endIndex);

  // Reset to first page when meetings change significantly
  useMemo(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [activeMeetings.length, totalPages, currentPage]);

  const formatDuration = (startTime: string) => {
    const diffMs = Date.now() - new Date(startTime).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 60) {
      return `${diffMins}m`;
    } else {
      const hours = Math.floor(diffMins / 60);
      const mins = diffMins % 60;
      return `${hours}h ${mins}m`;
    }
  };

  const handleEditMeeting = (meeting: Meeting) => {
    setMeetingToEdit(meeting);
    setEditDialogOpen(true);
  };

  const handleDeleteMeeting = (meeting: Meeting) => {
    setMeetingToDelete(meeting);
    setDeleteDialogOpen(true);
  };

  const handleInviteToMeeting = (meeting: Meeting) => {
    setMeetingToInvite(meeting);
    setInviteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (meetingToDelete && onDeleteMeeting) {
      await onDeleteMeeting(meetingToDelete.id);
    }
    setDeleteDialogOpen(false);
    setMeetingToDelete(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (value: string) => {
    setItemsPerPage(parseInt(value));
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Video className="h-5 w-5 text-[#007bff]" />
              Active Meetings ({activeMeetings.length})
            </CardTitle>
            
            {activeMeetings.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show:</span>
                <Select value={itemsPerPage.toString()} onValueChange={handleItemsPerPageChange}>
                  <SelectTrigger className="w-20 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="25">25</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {activeMeetings.length > 0 ? (
            <>
              <div className="space-y-3">
                {paginatedMeetings.map((meeting) => (
                  <div key={meeting.id} className="border rounded-lg p-4 hover:border-[#007bff]/50 hover:bg-blue-50/30 transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-medium text-[#004aad] mb-2">{meeting.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>Started: {new Date(meeting.start_time).toLocaleTimeString()}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>{meeting.participants.length} participants</span>
                          </div>
                        </div>
                        {meeting.meeting_link && (
                          <div className="mt-2">
                            <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                              Live Meeting
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button 
                          onClick={() => onJoinMeeting(meeting.id)}
                          className="bg-[#007bff] hover:bg-[#007bff]/90 text-white"
                          size="sm"
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Join
                        </Button>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-white border border-gray-200 shadow-lg z-50">
                            <DropdownMenuItem onClick={() => handleInviteToMeeting(meeting)} className="text-gray-700 hover:bg-gray-100 cursor-pointer">
                              <UserPlus className="h-4 w-4 mr-2" />
                              Invite Others
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditMeeting(meeting)} className="text-gray-700 hover:bg-gray-100 cursor-pointer">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Meeting
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => handleDeleteMeeting(meeting)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Meeting
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    Showing {startIndex + 1} to {Math.min(endIndex, activeMeetings.length)} of {activeMeetings.length} meetings
                  </div>
                  
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (currentPage > 1) handlePageChange(currentPage - 1);
                          }}
                          className={currentPage <= 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                      
                      <PaginationItem>
                        <span className="px-3 py-2 text-sm">
                          Page {currentPage} of {totalPages}
                        </span>
                      </PaginationItem>
                      
                      <PaginationItem>
                        <PaginationNext 
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (currentPage < totalPages) handlePageChange(currentPage + 1);
                          }}
                          className={currentPage >= totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          ) : (
            <div className="text-center p-6">
              <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">No active meetings</p>
              <p className="text-sm text-gray-400 mt-1">Start a new meeting to see it here</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-white border border-gray-200 shadow-xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-gray-900">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Delete Meeting
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-700">
              Are you sure you want to delete "{meetingToDelete?.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-100 border-gray-300 text-gray-900 hover:bg-gray-200">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700 text-white border-red-600"
            >
              Delete Meeting
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Meeting Dialog */}
      {editDialogOpen && meetingToEdit && (
        <EditMeetingDialog
          isOpen={editDialogOpen}
          onClose={() => {
            setEditDialogOpen(false);
            setMeetingToEdit(null);
          }}
          meeting={meetingToEdit}
          onUpdateMeeting={async (meetingId, updates) => {
            // This should connect to your existing meeting update logic
            console.log('Update meeting:', meetingId, updates);
          }}
          onDeleteMeeting={onDeleteMeeting}
        />
      )}

      {/* Invite to Meeting Dialog */}
      {inviteDialogOpen && meetingToInvite && (
        <InviteToMeetingDialog
          isOpen={inviteDialogOpen}
          onClose={() => {
            setInviteDialogOpen(false);
            setMeetingToInvite(null);
          }}
          meeting={meetingToInvite}
        />
      )}
    </>
  );
};

export default ActiveMeetingsList;
