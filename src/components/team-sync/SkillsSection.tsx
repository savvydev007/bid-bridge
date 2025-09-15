
import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Skill } from '@/types/team-sync';
import { useTeamSkills } from '@/hooks/use-team-skills';
import { LoaderCircle } from 'lucide-react';

// Experience level options
export const EXPERIENCE_OPTIONS = [
  '1-3 years',
  '4-6 years',
  '7-10 years',
  '10+ years'
];

interface SkillsSectionProps {
  teamMemberId: string | null;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ teamMemberId }) => {
  const [newSkillName, setNewSkillName] = useState('');
  const [yearsExperience, setYearsExperience] = useState('');
  
  const { 
    memberSkills, 
    isLoadingMemberSkills,
    addSkill,
    removeSkill
  } = useTeamSkills(teamMemberId || undefined);

  const handleAddSkill = () => {
    if (!newSkillName || !yearsExperience || !teamMemberId) return;
    
    addSkill.mutate({
      teamMemberId,
      skill: {
        name: newSkillName,
        years_experience: yearsExperience
      }
    });
    
    // Reset form
    setNewSkillName('');
    setYearsExperience('');
  };

  const handleRemoveSkill = (skillId: string) => {
    if (!teamMemberId) return;
    
    removeSkill.mutate({
      teamMemberId,
      skillId
    });
  };

  if (!teamMemberId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Skills & Expertise</CardTitle>
          <CardDescription>
            Save the basic information first to add skills.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Skills & Expertise</CardTitle>
        <CardDescription>
          Add skills and expertise for this team member
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium mb-1" htmlFor="skill-name">
              Skill Name
            </label>
            <Input
              id="skill-name"
              placeholder="Enter skill name"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="years-experience">
              Years of Experience
            </label>
            <Select
              value={yearsExperience}
              onValueChange={setYearsExperience}
            >
              <SelectTrigger id="years-experience">
                <SelectValue placeholder="Select experience" />
              </SelectTrigger>
              <SelectContent>
                {EXPERIENCE_OPTIONS.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button 
          type="button" 
          onClick={handleAddSkill}
          disabled={!newSkillName || !yearsExperience || addSkill.isPending}
          className="bg-[#004aad] hover:bg-[#004aad]/90"
        >
          {addSkill.isPending && <LoaderCircle className="w-4 h-4 mr-2 animate-spin" />}
          <Plus className="w-4 h-4 mr-2" />
          Add Skill
        </Button>

        <div className="mt-6">
          <h3 className="text-lg font-medium mb-3">Skills List</h3>
          {isLoadingMemberSkills ? (
            <div className="flex items-center justify-center h-20">
              <LoaderCircle className="w-6 h-6 animate-spin text-[#004aad]" />
              <span className="ml-2">Loading skills...</span>
            </div>
          ) : memberSkills && memberSkills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {memberSkills.map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="secondary"
                  className="text-sm py-2 pl-3 pr-2 flex items-center gap-2"
                >
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-xs bg-[#004aad]/10 text-[#004aad] px-1.5 py-0.5 rounded-full">
                    {skill.years_experience}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-5 w-5 p-0 ml-1 text-gray-500 hover:text-red-500 hover:bg-transparent"
                    onClick={() => handleRemoveSkill(skill.id!)}
                  >
                    <X className="h-3 w-3" />
                    <span className="sr-only">Remove</span>
                  </Button>
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No skills added yet.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SkillsSection;
