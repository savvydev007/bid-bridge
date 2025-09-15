
import React, { useState, useMemo } from 'react';
import { TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, CheckSquare } from 'lucide-react';
import ChecklistCard from './ChecklistCard';
import ExpandedChecklistView from './ExpandedChecklistView';
import CreateChecklistDialog from './CreateChecklistDialog';

interface ChecklistsTabProps {
  searchQuery: string;
}

const ChecklistsTab: React.FC<ChecklistsTabProps> = ({ searchQuery }) => {
  const [selectedChecklist, setSelectedChecklist] = useState<any>(null);
  const [isChecklistExpanded, setIsChecklistExpanded] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [customChecklists, setCustomChecklists] = useState<any[]>([]);

  const defaultChecklists = [
    {
      id: 1,
      title: "Federal Proposal Submission Checklist",
      description: "Essential steps to ensure your federal proposal meets all requirements before submission",
      items: [
        "Verify all required forms are completed and signed",
        "Confirm compliance with page limits and formatting requirements",
        "Review pricing calculations and ensure mathematical accuracy",
        "Check that all referenced attachments are included",
        "Validate that proposal addresses all evaluation criteria",
        "Ensure past performance examples meet recency requirements",
        "Confirm key personnel qualifications match solicitation needs",
        "Review and finalize executive summary",
        "Conduct final spell-check and grammar review",
        "Verify submission method and deadline compliance"
      ],
      isCustom: false
    },
    {
      id: 2,
      title: "Pre-Bid Conference Preparation",
      description: "Comprehensive checklist to maximize value from pre-bid meetings and site visits",
      items: [
        "Register for pre-bid conference by required deadline",
        "Review solicitation thoroughly before attending",
        "Prepare list of technical and procedural questions",
        "Identify key personnel to attend the conference",
        "Research the venue and plan arrival logistics",
        "Bring copies of relevant sections for reference",
        "Prepare materials for potential networking opportunities",
        "Plan to take detailed notes during presentations",
        "Identify follow-up questions that may arise",
        "Schedule internal debrief meeting post-conference"
      ],
      isCustom: false
    },
    {
      id: 3,
      title: "Compliance Review & Risk Assessment",
      description: "Systematic approach to identify and mitigate compliance risks in government contracting",
      items: [
        "Review all FAR and DFAR clauses mentioned in solicitation",
        "Assess organizational capability to meet technical requirements",
        "Evaluate financial capacity for contract performance",
        "Confirm required certifications are current and valid",
        "Review insurance requirements and current coverage",
        "Assess security clearance requirements vs. current staff",
        "Evaluate subcontractor compliance and qualifications",
        "Review environmental and safety compliance requirements",
        "Assess data security and privacy protection capabilities",
        "Document any compliance gaps and mitigation strategies"
      ],
      isCustom: false
    }
  ];

  const allChecklists = [...defaultChecklists, ...customChecklists];

  const filteredChecklists = useMemo(() => {
    if (!searchQuery.trim()) return allChecklists;
    
    const query = searchQuery.toLowerCase();
    return allChecklists.filter(checklist => 
      checklist.title.toLowerCase().includes(query) ||
      checklist.description.toLowerCase().includes(query) ||
      checklist.items.some((item: string) => item.toLowerCase().includes(query))
    );
  }, [allChecklists, searchQuery]);

  const handleExpandChecklist = (checklist: any) => {
    setSelectedChecklist(checklist);
    setIsChecklistExpanded(true);
  };

  const handleCloseExpanded = () => {
    setIsChecklistExpanded(false);
    setSelectedChecklist(null);
  };

  const handleCreateChecklist = (newChecklist: any) => {
    const checklistWithId = {
      ...newChecklist,
      id: Date.now(),
      isCustom: true
    };
    setCustomChecklists(prev => [...prev, checklistWithId]);
    setIsCreateDialogOpen(false);
  };

  const handleDeleteChecklist = (checklistId: number) => {
    setCustomChecklists(prev => prev.filter(checklist => checklist.id !== checklistId));
  };

  return (
    <TabsContent value="checklists" className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-[#004aad]">Organizational Plans & Checklists</h3>
        <Button 
          className="bg-[#004aad] hover:bg-[#003a8c]"
          onClick={() => setIsCreateDialogOpen(true)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Checklist
        </Button>
      </div>
      
      {filteredChecklists.length === 0 ? (
        <div className="text-center py-12">
          <CheckSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          {searchQuery.trim() ? (
            <>
              <p className="text-gray-500 text-lg">No checklists found matching "{searchQuery}"</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search terms</p>
            </>
          ) : (
            <>
              <p className="text-gray-500 text-lg">No checklists available</p>
              <p className="text-gray-400 text-sm mt-2">Create your first custom checklist</p>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredChecklists.map((checklist) => (
            <ChecklistCard
              key={checklist.id}
              title={checklist.title}
              description={checklist.description}
              items={checklist.items}
              onExpand={() => handleExpandChecklist(checklist)}
              onDelete={() => handleDeleteChecklist(checklist.id)}
              isCustom={checklist.isCustom}
            />
          ))}
        </div>
      )}

      {/* Expanded Checklist View */}
      {selectedChecklist && (
        <ExpandedChecklistView
          checklist={selectedChecklist}
          isOpen={isChecklistExpanded}
          onClose={handleCloseExpanded}
        />
      )}

      {/* Create Checklist Dialog */}
      <CreateChecklistDialog
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
        onSave={handleCreateChecklist}
      />
    </TabsContent>
  );
};

export default ChecklistsTab;
