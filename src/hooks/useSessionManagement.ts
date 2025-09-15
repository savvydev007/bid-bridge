
import { useState, useEffect } from 'react';
import { sessionService, SessionInfo, PaginatedLoginHistory } from '@/services/sessionService';
import { useToast } from '@/hooks/use-toast';

export const useSessionManagement = () => {
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [paginatedLoginHistory, setPaginatedLoginHistory] = useState<PaginatedLoginHistory>({
    entries: [],
    totalCount: 0,
    totalPages: 0,
    currentPage: 1
  });
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();

  const loadSessions = async () => {
    try {
      const activeSessions = await sessionService.getActiveSessions();
      setSessions(activeSessions);
    } catch (error) {
      console.error('Error loading sessions:', error);
    }
  };

  const loadLoginHistory = async (page: number = 1) => {
    try {
      const paginatedData = await sessionService.getLoginHistoryWithPagination(page, 10);
      setPaginatedLoginHistory(paginatedData);
      setCurrentPage(page);
    } catch (error) {
      console.error('Error loading login history:', error);
    }
  };

  const terminateSession = async (sessionId: string, deviceName: string) => {
    try {
      await sessionService.terminateSession(sessionId);
      await loadSessions();
      toast({
        title: `Signed out from ${deviceName}`,
        description: `You have been signed out from ${deviceName}.`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out from device.",
        variant: "destructive"
      });
    }
  };

  const terminateAllOtherSessions = async () => {
    try {
      await sessionService.terminateAllOtherSessions();
      await loadSessions();
      toast({
        title: "Signed out from all devices",
        description: "You have been signed out of all other devices."
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to sign out from all devices.",
        variant: "destructive"
      });
    }
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= paginatedLoginHistory.totalPages) {
      loadLoginHistory(page);
    }
  };

  const nextPage = () => {
    if (currentPage < paginatedLoginHistory.totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([loadSessions(), loadLoginHistory(1)]);
      setIsLoading(false);
    };
    
    loadData();
  }, []);

  return {
    sessions,
    loginHistory: paginatedLoginHistory.entries, // Keep backward compatibility
    paginatedLoginHistory,
    isLoading,
    currentPage,
    terminateSession,
    terminateAllOtherSessions,
    goToPage,
    nextPage,
    previousPage,
    refreshData: () => Promise.all([loadSessions(), loadLoginHistory(currentPage)])
  };
};
