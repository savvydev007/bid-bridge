import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Plus, Upload, Target, Users, Calendar, DollarSign, FileText, Shield } from 'lucide-react';
import { useRiskScenarios } from '@/hooks/use-risk-scenarios';
import { ScenarioType, ScenarioDifficulty, CreateScenarioData, MitigationPlan } from '@/types/risk-shield';
interface CreateNewTabProps {
  onScenarioCreated: (scenarioId: string) => void;
}
const CreateNewTab: React.FC<CreateNewTabProps> = ({
  onScenarioCreated
}) => {
  const {
    createScenario
  } = useRiskScenarios();
  const [isCreating, setIsCreating] = useState(false);

  // Basic Information
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [scenarioType, setScenarioType] = useState<ScenarioType>('custom');
  const [difficulty, setDifficulty] = useState<ScenarioDifficulty>('beginner');

  // Industry & Agency Information
  const [industryNaics, setIndustryNaics] = useState('');
  const [solicitationType, setSolicitationType] = useState('');
  const [issuingAgency, setIssuingAgency] = useState('');

  // Challenges & Outcomes
  const [challenges, setChallenges] = useState<string[]>([]);
  const [currentChallenge, setCurrentChallenge] = useState('');
  const [expectedOutcomes, setExpectedOutcomes] = useState<string[]>([]);
  const [currentOutcome, setCurrentOutcome] = useState('');

  // Tags & References
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');
  const [referenceFiles, setReferenceFiles] = useState<File[]>([]);

  // Extended Information
  const [solicitationNumber, setSolicitationNumber] = useState('');
  const [leadName, setLeadName] = useState('');
  const [leadTitle, setLeadTitle] = useState('');
  const [leadRole, setLeadRole] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [submissionDeadline, setSubmissionDeadline] = useState('');
  const [contractValue, setContractValue] = useState('');
  const [proposalSubmitted, setProposalSubmitted] = useState(false);
  const [rfpLink, setRfpLink] = useState('');

  // Mitigation Plan
  const [mitigationPlan, setMitigationPlan] = useState<MitigationPlan>({
    riskChallenge: '',
    impactIfNotAddressed: '',
    mitigationSteps: [],
    contingencyPlan: '',
    ownerResponsiblePerson: '',
    timelineForExecution: ''
  });
  const [currentMitigationStep, setCurrentMitigationStep] = useState('');
  const addChallenge = () => {
    if (currentChallenge.trim() && !challenges.includes(currentChallenge.trim())) {
      setChallenges([...challenges, currentChallenge.trim()]);
      setCurrentChallenge('');
    }
  };
  const removeChallenge = (challenge: string) => {
    setChallenges(challenges.filter(c => c !== challenge));
  };
  const addOutcome = () => {
    if (currentOutcome.trim() && !expectedOutcomes.includes(currentOutcome.trim())) {
      setExpectedOutcomes([...expectedOutcomes, currentOutcome.trim()]);
      setCurrentOutcome('');
    }
  };
  const removeOutcome = (outcome: string) => {
    setExpectedOutcomes(expectedOutcomes.filter(o => o !== outcome));
  };
  const addTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag('');
    }
  };
  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };
  const addMitigationStep = () => {
    if (currentMitigationStep.trim() && !mitigationPlan.mitigationSteps.includes(currentMitigationStep.trim())) {
      setMitigationPlan({
        ...mitigationPlan,
        mitigationSteps: [...mitigationPlan.mitigationSteps, currentMitigationStep.trim()]
      });
      setCurrentMitigationStep('');
    }
  };
  const removeMitigationStep = (step: string) => {
    setMitigationPlan({
      ...mitigationPlan,
      mitigationSteps: mitigationPlan.mitigationSteps.filter(s => s !== step)
    });
  };
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setReferenceFiles([...referenceFiles, ...Array.from(files)]);
    }
  };
  const removeFile = (fileName: string) => {
    setReferenceFiles(referenceFiles.filter(f => f.name !== fileName));
  };

  // Check if form is valid - only require title as minimum
  const isFormValid = title.trim().length > 0;
  const handleCreateScenario = async () => {
    if (!isFormValid) return;
    setIsCreating(true);
    try {
      const scenarioData: CreateScenarioData = {
        title: title.trim(),
        description: description.trim() || undefined,
        scenario_type: scenarioType,
        difficulty,
        industry_naics: industryNaics.trim() || undefined,
        solicitation_type: solicitationType.trim() || undefined,
        issuing_agency: issuingAgency.trim() || undefined,
        challenges,
        expected_outcomes: expectedOutcomes,
        tags,
        reference_docs: referenceFiles,
        solicitation_number: solicitationNumber.trim() || undefined,
        lead_name: leadName.trim() || undefined,
        lead_title: leadTitle.trim() || undefined,
        lead_role: leadRole.trim() || undefined,
        lead_email: leadEmail.trim() || undefined,
        submission_deadline: submissionDeadline || undefined,
        contract_value: contractValue.trim() || undefined,
        proposal_submitted: proposalSubmitted,
        rfp_link: rfpLink.trim() || undefined,
        mitigation_plan: mitigationPlan
      };
      const scenarioId = await createScenario(scenarioData);
      if (scenarioId) {
        onScenarioCreated(scenarioId);
        // Reset form
        setTitle('');
        setDescription('');
        setScenarioType('custom');
        setDifficulty('beginner');
        setIndustryNaics('');
        setSolicitationType('');
        setIssuingAgency('');
        setChallenges([]);
        setExpectedOutcomes([]);
        setTags([]);
        setReferenceFiles([]);
        setSolicitationNumber('');
        setLeadName('');
        setLeadTitle('');
        setLeadRole('');
        setLeadEmail('');
        setSubmissionDeadline('');
        setContractValue('');
        setProposalSubmitted(false);
        setRfpLink('');
        setMitigationPlan({
          riskChallenge: '',
          impactIfNotAddressed: '',
          mitigationSteps: [],
          contingencyPlan: '',
          ownerResponsiblePerson: '',
          timelineForExecution: ''
        });
      }
    } catch (error) {
      console.error('Error creating scenario:', error);
    } finally {
      setIsCreating(false);
    }
  };
  return <div className="space-y-6 bg-white">
      {/* 🎯 Basic Information */}
      <Card>
        <CardHeader className="bg-blue-50">
          <CardTitle className="flex items-center text-[#004aad]">
            
            🎯 Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div>
            <Label htmlFor="title">Scenario Title *</Label>
            <Input id="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter a clear, descriptive title for your scenario" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" value={description} onChange={e => setDescription(e.target.value)} placeholder="Provide a detailed description of the scenario context and objectives" className="mt-1" rows={3} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="scenario-type">Scenario Type</Label>
              <Select value={scenarioType} onValueChange={(value: ScenarioType) => setScenarioType(value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select scenario type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deadline">Deadline Management</SelectItem>
                  <SelectItem value="compliance">Compliance Challenge</SelectItem>
                  <SelectItem value="budget">Budget Constraint</SelectItem>
                  <SelectItem value="staffing">Staffing Issue</SelectItem>
                  <SelectItem value="scope">Scope Change</SelectItem>
                  <SelectItem value="pricing">Pricing Strategy</SelectItem>
                  <SelectItem value="protest">Bid Protest</SelectItem>
                  <SelectItem value="custom">Custom Scenario</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="difficulty">Difficulty Level</Label>
              <Select value={difficulty} onValueChange={(value: ScenarioDifficulty) => setDifficulty(value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 🏭 Industry & Agency Information */}
      <Card>
        <CardHeader className="bg-green-50">
          <CardTitle className="flex items-center text-green-700">
            
            🏭 Industry & Agency Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="industry-naics">Industry NAICS Code</Label>
              <Input id="industry-naics" value={industryNaics} onChange={e => setIndustryNaics(e.target.value)} placeholder="e.g., 541511" className="mt-1" />
            </div>

            <div>
              <Label htmlFor="solicitation-type">Solicitation Type</Label>
              <Select value={solicitationType} onValueChange={setSolicitationType}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RFP">RFP</SelectItem>
                  <SelectItem value="RFQ">RFQ</SelectItem>
                  <SelectItem value="IFB">IFB</SelectItem>
                  <SelectItem value="SBIR">SBIR</SelectItem>
                  <SelectItem value="GSA">GSA</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="issuing-agency">Issuing Agency</Label>
              <Input id="issuing-agency" value={issuingAgency} onChange={e => setIssuingAgency(e.target.value)} placeholder="e.g., Department of Defense" className="mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 🚧 Challenges & Expected Outcomes */}
      <Card>
        <CardHeader className="bg-red-50">
          <CardTitle className="flex items-center text-red-700">
            
            🚧 Challenges & Expected Outcomes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div>
            <Label htmlFor="challenges">Key Challenges</Label>
            <div className="flex gap-2 mt-1">
              <Input id="challenges" value={currentChallenge} onChange={e => setCurrentChallenge(e.target.value)} placeholder="Enter a challenge and press Add" onKeyPress={e => e.key === 'Enter' && addChallenge()} />
              <Button onClick={addChallenge} variant="outline" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {challenges.map((challenge, index) => <Badge key={index} variant="destructive" className="flex items-center gap-1">
                  {challenge}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeChallenge(challenge)} />
                </Badge>)}
            </div>
          </div>

          <div>
            <Label htmlFor="outcomes">Expected Outcomes</Label>
            <div className="flex gap-2 mt-1">
              <Input id="outcomes" value={currentOutcome} onChange={e => setCurrentOutcome(e.target.value)} placeholder="Enter an expected outcome and press Add" onKeyPress={e => e.key === 'Enter' && addOutcome()} />
              <Button onClick={addOutcome} variant="outline" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {expectedOutcomes.map((outcome, index) => <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {outcome}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeOutcome(outcome)} />
                </Badge>)}
            </div>
          </div>

          <div>
            <Label htmlFor="tags">Tags</Label>
            <div className="flex gap-2 mt-1">
              <Input id="tags" value={currentTag} onChange={e => setCurrentTag(e.target.value)} placeholder="Enter a tag and press Add" onKeyPress={e => e.key === 'Enter' && addTag()} />
              <Button onClick={addTag} variant="outline" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {tags.map((tag, index) => <Badge key={index} variant="outline" className="flex items-center gap-1">
                  {tag}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                </Badge>)}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 📋 Extended Information */}
      <Card>
        <CardHeader className="bg-purple-50">
          <CardTitle className="flex items-center text-purple-700">
            
            📋 Extended Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="solicitation-number">Solicitation Number</Label>
              <Input id="solicitation-number" value={solicitationNumber} onChange={e => setSolicitationNumber(e.target.value)} placeholder="e.g., W912DY-23-R-0001" className="mt-1" />
            </div>

            <div>
              <Label htmlFor="submission-deadline">Submission Deadline</Label>
              <Input id="submission-deadline" type="datetime-local" value={submissionDeadline} onChange={e => setSubmissionDeadline(e.target.value)} className="mt-1" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="lead-name">Lead Name</Label>
              <Input id="lead-name" value={leadName} onChange={e => setLeadName(e.target.value)} placeholder="John Smith" className="mt-1" />
            </div>

            <div>
              <Label htmlFor="lead-title">Lead Title</Label>
              <Input id="lead-title" value={leadTitle} onChange={e => setLeadTitle(e.target.value)} placeholder="Proposal Manager" className="mt-1" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="lead-role">Lead Role</Label>
              <Input id="lead-role" value={leadRole} onChange={e => setLeadRole(e.target.value)} placeholder="Team Lead" className="mt-1" />
            </div>

            <div>
              <Label htmlFor="lead-email">Lead Email</Label>
              <Input id="lead-email" type="email" value={leadEmail} onChange={e => setLeadEmail(e.target.value)} placeholder="john.smith@company.com" className="mt-1" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contract-value">Contract Value</Label>
              <Input id="contract-value" value={contractValue} onChange={e => setContractValue(e.target.value)} placeholder="$1,000,000" className="mt-1" />
            </div>

            <div>
              <Label htmlFor="rfp-link">RFP Link</Label>
              <Input id="rfp-link" type="url" value={rfpLink} onChange={e => setRfpLink(e.target.value)} placeholder="https://sam.gov/..." className="mt-1" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input type="checkbox" id="proposal-submitted" checked={proposalSubmitted} onChange={e => setProposalSubmitted(e.target.checked)} className="rounded" />
            <Label htmlFor="proposal-submitted">Proposal has been submitted</Label>
          </div>
        </CardContent>
      </Card>

      {/* 🛡️ Mitigation Plan */}
      <Card>
        <CardHeader className="bg-orange-50">
          <CardTitle className="flex items-center text-orange-700">
            
            🛡️ Mitigation Plan
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div>
            <Label htmlFor="risk-challenge">Risk/Challenge</Label>
            <Textarea id="risk-challenge" value={mitigationPlan.riskChallenge || ''} onChange={e => setMitigationPlan({
            ...mitigationPlan,
            riskChallenge: e.target.value
          })} placeholder="Describe the primary risk or challenge" className="mt-1" rows={2} />
          </div>

          <div>
            <Label htmlFor="impact">Impact if Not Addressed</Label>
            <Textarea id="impact" value={mitigationPlan.impactIfNotAddressed || ''} onChange={e => setMitigationPlan({
            ...mitigationPlan,
            impactIfNotAddressed: e.target.value
          })} placeholder="What happens if this risk is not mitigated?" className="mt-1" rows={2} />
          </div>

          <div>
            <Label htmlFor="mitigation-steps">Mitigation Steps</Label>
            <div className="flex gap-2 mt-1">
              <Input id="mitigation-steps" value={currentMitigationStep} onChange={e => setCurrentMitigationStep(e.target.value)} placeholder="Enter a mitigation step and press Add" onKeyPress={e => e.key === 'Enter' && addMitigationStep()} />
              <Button onClick={addMitigationStep} variant="outline" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {mitigationPlan.mitigationSteps.map((step, index) => <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {step}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeMitigationStep(step)} />
                </Badge>)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contingency-plan">Contingency Plan</Label>
              <Textarea id="contingency-plan" value={mitigationPlan.contingencyPlan || ''} onChange={e => setMitigationPlan({
              ...mitigationPlan,
              contingencyPlan: e.target.value
            })} placeholder="Backup plan if primary mitigation fails" className="mt-1" rows={2} />
            </div>

            <div>
              <Label htmlFor="timeline">Timeline for Execution</Label>
              <Textarea id="timeline" value={mitigationPlan.timelineForExecution || ''} onChange={e => setMitigationPlan({
              ...mitigationPlan,
              timelineForExecution: e.target.value
            })} placeholder="When should these steps be completed?" className="mt-1" rows={2} />
            </div>
          </div>

          <div>
            <Label htmlFor="owner">Owner/Responsible Person</Label>
            <Input id="owner" value={mitigationPlan.ownerResponsiblePerson || ''} onChange={e => setMitigationPlan({
            ...mitigationPlan,
            ownerResponsiblePerson: e.target.value
          })} placeholder="Who is responsible for executing this plan?" className="mt-1" />
          </div>
        </CardContent>
      </Card>

      {/* 📎 Reference Documents */}
      <Card>
        <CardHeader className="bg-gray-50">
          <CardTitle className="flex items-center text-gray-700">
            
            📎 Reference Documents
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div>
            <Label htmlFor="reference-files">Upload Reference Documents</Label>
            <div className="mt-1">
              <input type="file" id="reference-files" multiple onChange={handleFileUpload} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#004aad] file:text-white hover:file:bg-[#003b8e]" />
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {referenceFiles.map((file, index) => <Badge key={index} variant="outline" className="flex items-center gap-1">
                  {file.name}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => removeFile(file.name)} />
                </Badge>)}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Button */}
      <div className="flex justify-end">
        <Button onClick={handleCreateScenario} disabled={!isFormValid || isCreating} className="bg-[#004aad] hover:bg-[#003b8e] text-white px-8 py-2">
          {isCreating ? 'Creating...' : 'Create Scenario'}
        </Button>
      </div>
    </div>;
};
export default CreateNewTab;