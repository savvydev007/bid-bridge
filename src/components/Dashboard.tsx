
import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PatternSightHeader from './pattern-sight/sections/PatternSightHeader';
import BidOutcomeTracker from './pattern-sight/sections/BidOutcomeTracker';
import StrategyPulse from './pattern-sight/sections/strategy-pulse/StrategyPulse';
import PatternSightTimeline from './pattern-sight/sections/PatternSightTimeline';
import AddOutcomeModal from './pattern-sight/outcome-modal/AddOutcomeModal';
import { usePatternSightData } from './pattern-sight/hooks/usePatternSightData';
import { addOutcome, editOutcome, deleteOutcome } from './pattern-sight/services/outcomeService';
import { useProjectSyncDB } from '@/hooks/use-project-sync-db';
import { ProjectSync } from '@/types/project-sync';
import { BidOutcome } from './pattern-sight/PatternSight';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { projects } = useProjectSyncDB();
  const {
    feedbackEntries,
    modalOpen,
    setModalOpen,
    setFeedbackEntries,
    editingOutcome,
    setEditingOutcome
  } = usePatternSightData();

  // Transform ProjectSync data to BidOutcome format with accurate financial mapping
  const bidOutcomes: BidOutcome[] = projects.map((project: ProjectSync) => {
    let status: 'win' | 'loss' | 'pending' = 'pending';

    // Map ProjectSync bid_status to outcome status with more comprehensive mapping
    if (project.bid_status === 'Awarded' || project.outcome === 'win') {
      status = 'win';
    } else if (project.bid_status === 'Lost' || project.outcome === 'loss') {
      status = 'loss';
    } else if (project.bid_status === 'Submitted' || project.bid_status === 'In Progress') {
      status = 'pending';
    }

    // Use awarded_amount if available (for wins), otherwise use estimated_value
    let financialAmount = 0;
    const amountToUse = status === 'win' && project.awarded_amount ? project.awarded_amount : project.estimated_value;
    if (amountToUse) {
      // Clean the string and parse as number
      const cleanAmount = amountToUse.replace(/[$,\s]/g, '');
      const parsedAmount = parseFloat(cleanAmount);
      if (!isNaN(parsedAmount)) {
        financialAmount = parsedAmount;
      }
    }
    return {
      id: project.solicitation_id || project.id || '',
      title: project.project_name,
      agency: project.issuing_agency || 'Unknown Agency',
      status,
      amount: financialAmount,
      date: project.submission_deadline ? new Date(project.submission_deadline).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      // Pass through additional data for context
      projectData: {
        estimatedValue: project.estimated_value,
        awardedAmount: project.awarded_amount,
        bidType: project.bid_type,
        fundingSource: project.funding_source,
        tags: project.tags,
        assignedTeamMembers: project.assigned_team_members,
        agencyFeedback: project.agency_feedback,
        selfEvaluation: project.self_evaluation
      }
    };
  });

  const handleAddOutcome = (data: any) => {
    if (editingOutcome) {
      editOutcome(editingOutcome.id, data, () => {}, setFeedbackEntries);
      setEditingOutcome(null);
    } else {
      addOutcome(data, () => {}, setFeedbackEntries);
    }
    setModalOpen(false);
  };

  const handleEditOutcome = (outcome: BidOutcome) => {
    // Find corresponding feedback if it exists
    const feedback = feedbackEntries.find(entry => entry.id === parseInt(outcome.id));

    // Set the outcome for editing and open the modal
    setEditingOutcome({
      ...outcome,
      id: outcome.id,
      // Keep as string
      feedback: feedback || null
    });
    setModalOpen(true);
  };

  const handleDeleteOutcome = (id: string) => {
    deleteOutcome(id, () => {}, setFeedbackEntries);
  };

  const handleAskArnieClick = () => {
    // Use Chatling API to open the widget
    if (window.Chatling) {
      window.Chatling.open();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Personal greeting and Ask ARNIE button */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#004aad]">
            Welcome{user?.firstName ? `, ${user.firstName}` : ''}! 👋
          </h1>
          <p className="text-gray-600 mt-2">Your Pattern Sight™ dashboard helps you track performance and grow smarter.</p>
        </div>
      </div>
      
      {/* Full width BID Outcome Tracker */}
      <div className="mb-8">
        <BidOutcomeTracker outcomes={bidOutcomes} showActions={false} />
      </div>
      
      {/* Full width Strategy Pulse with project data - restored full functionality */}
      <div className="mb-8">
        <StrategyPulse outcomes={bidOutcomes} projects={projects} />
      </div>
      
      <AddOutcomeModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        onSubmit={handleAddOutcome} 
        editingOutcome={editingOutcome} 
      />
    </div>
  );
};

export default Dashboard;
