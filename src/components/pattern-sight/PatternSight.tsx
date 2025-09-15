
import React from 'react';
import BidOutcomeTracker from './sections/BidOutcomeTracker';
import FeedbackInsights from './sections/FeedbackInsights';
import StrategyPulse from './sections/strategy-pulse';
import PatternSightTimeline from './sections/PatternSightTimeline';
import AddOutcomeModal from './outcome-modal';
import PatternSightHeader from './sections/PatternSightHeader';
import AddOutcomeButton from './sections/AddOutcomeButton';
import { usePatternSightData } from './hooks/usePatternSightData';
import { addOutcome, editOutcome, deleteOutcome } from './services/outcomeService';
import RecentSuccessStories from './sections/RecentSuccessStories';
import { useProjectSyncDB } from '@/hooks/use-project-sync-db';
import { ProjectSync } from '@/types/project-sync';

// Types for our outcome data
export interface BidOutcome {
  id: string; 
  title: string;
  agency: string;
  status: 'win' | 'loss' | 'pending'; 
  amount: number;
  date: string;
  projectData?: {
    estimatedValue?: string;
    awardedAmount?: string;
    bidType?: string;
    fundingSource?: string;
    tags?: string[];
    assignedTeamMembers?: string[];
    agencyFeedback?: string;
    selfEvaluation?: string;
  };
}

export interface FeedbackEntry {
  id: number;
  bidTitle: string;
  agencyFeedback: string | null;
  selfEvaluation: string | null;
  reasonLost: string | null;
}

const PatternSight: React.FC = () => {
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
    const amountToUse = status === 'win' && project.awarded_amount 
      ? project.awarded_amount 
      : project.estimated_value;
    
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
      id: outcome.id, // Keep as string
      feedback: feedback || null
    });
    setModalOpen(true);
  };
  
  const handleDeleteOutcome = (id: string) => {
    deleteOutcome(id, () => {}, setFeedbackEntries);
  };
  
  // Filter success stories (winning bids)
  const successStories = bidOutcomes.filter(outcome => outcome.status === 'win');
  
  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <PatternSightHeader />
      
      {/* Replace the traditional layout with the new image */}
      <div className="mb-8">
        <img 
          src="/lovable-uploads/f6e5e019-87ee-4e11-8610-f1ee79b2d2a5.png" 
          alt="Bid Outcome Tracker"
          className="w-full h-auto rounded-lg border border-gray-200"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <BidOutcomeTracker 
            outcomes={bidOutcomes} 
            onEdit={handleEditOutcome}
            onDelete={handleDeleteOutcome}
          />
          
          {/* Add Recent Success Stories section */}
          <div className="mt-6">
            <RecentSuccessStories successStories={successStories} />
          </div>
        </div>
        <div>
          <FeedbackInsights 
            entries={feedbackEntries} 
            onEdit={(outcome) => handleEditOutcome(outcome as BidOutcome)}
            onDelete={(id) => handleDeleteOutcome(id.toString())}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <StrategyPulse outcomes={bidOutcomes} projects={projects} />
        <PatternSightTimeline outcomes={bidOutcomes} />
      </div>
      
      <AddOutcomeButton onClick={() => {
        setEditingOutcome(null); // Reset editing when adding new
        setModalOpen(true);
      }} />
      
      <AddOutcomeModal 
        open={modalOpen} 
        onOpenChange={setModalOpen} 
        onSubmit={handleAddOutcome}
        editingOutcome={editingOutcome}
      />
    </div>
  );
};

export default PatternSight;
