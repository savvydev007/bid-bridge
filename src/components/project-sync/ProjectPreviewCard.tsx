
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProjectSync } from '@/types/project-sync';
import { format } from 'date-fns';
import { Calendar, DollarSign, Users, Building, FileText, Tag, User, Mail, Phone, MapPin, Trophy, XCircle, Clock, Ban, HelpCircle } from 'lucide-react';

interface ProjectPreviewCardProps {
  project: ProjectSync;
  onClose: () => void;
}

const ProjectPreviewCard: React.FC<ProjectPreviewCardProps> = ({ project, onClose }) => {
  const formatCurrency = (value: string | undefined) => {
    if (!value) return '';
    const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ''));
    if (isNaN(numericValue)) return value;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(numericValue);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Awarded':
        return 'bg-yellow-100 text-yellow-700';
      case 'Won':
        return 'bg-green-100 text-green-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Submitted':
        return 'bg-purple-100 text-purple-800';
      case 'Lost':
        return 'bg-red-100 text-red-800';
      case 'Cancelled':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getOutcomeDisplay = (outcome: string | undefined) => {
    if (!outcome) return null;

    const outcomeConfig = {
      'win': { label: 'Won', icon: Trophy, color: 'bg-green-100 text-green-800' },
      'loss': { label: 'Loss', icon: XCircle, color: 'bg-red-100 text-red-800' },
      'in-review': { label: 'In Review', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
      'cancelled': { label: 'Cancelled', icon: Ban, color: 'bg-gray-100 text-gray-800' },
      'never-responded': { label: 'Never Responded', icon: HelpCircle, color: 'bg-gray-100 text-gray-800' }
    };

    const config = outcomeConfig[outcome as keyof typeof outcomeConfig];
    if (!config) return null;

    const IconComponent = config.icon;

    return (
      <Badge className={`${config.color} font-medium flex items-center gap-1`}>
        <IconComponent className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  return (
    <Card className="w-full max-w-2xl bg-white shadow-lg border-2 border-[#007bff]/20">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-xl text-[#004aad] mb-2 text-left">{project.project_name}</CardTitle>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge className={`${getStatusColor(project.bid_status)} font-medium`}>
                {project.bid_status}
              </Badge>
              <Badge variant="outline" className="bg-gray-50">
                {project.bid_type}
              </Badge>
              {project.outcome && getOutcomeDisplay(project.outcome)}
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl font-bold p-1"
          >
            ×
          </button>
        </div>

        {project.solicitation_id && (
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <FileText className="w-4 h-4 mr-2" />
            <span>Solicitation: {project.solicitation_id}</span>
          </div>
        )}

        <div className="space-y-2">
          {project.issuing_agency && (
            <div className="flex items-center text-sm text-gray-600">
              <Building className="w-4 h-4 mr-2" />
              <span>{project.issuing_agency}</span>
            </div>
          )}

          {project.location && (
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              <span>{project.location}</span>
            </div>
          )}

          {project.submission_address_portal && (
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              <span className="truncate">Submission: {project.submission_address_portal}</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Outcome Information */}
        {(project.outcome || project.agency_feedback || project.self_evaluation || project.debriefing_notes) && (
          <div className="bg-blue-50 p-3 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center text-left">
              <Trophy className="w-4 h-4 mr-1" />
              Project Outcome
            </h4>
            <div className="space-y-2 text-sm text-left">
              {project.outcome && (
                <div>
                  <span className="font-medium">Final Outcome: </span>
                  <span className="capitalize">{project.outcome.replace('-', ' ')}</span>
                </div>
              )}
              {project.agency_feedback && (
                <div>
                  <span className="font-medium">Agency Feedback: </span>
                  <p className="text-gray-700 mt-1">{project.agency_feedback}</p>
                </div>
              )}
              {project.self_evaluation && (
                <div>
                  <span className="font-medium">Self Evaluation: </span>
                  <p className="text-gray-700 mt-1">{project.self_evaluation}</p>
                </div>
              )}
              {project.debriefing_notes && (
                <div>
                  <span className="font-medium">Debriefing Notes: </span>
                  <p className="text-gray-700 mt-1">{project.debriefing_notes}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Financial Information */}
        {(project.estimated_value || project.awarded_amount) && (
          <div className="bg-green-50 p-3 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2 flex items-center text-left">
              <DollarSign className="w-4 h-4 mr-1" />
              Financial Details
            </h4>
            <div className="space-y-1 text-sm text-left">
              {project.estimated_value && (
                <div>
                  <span className="font-medium">Estimated Value: </span>
                  {formatCurrency(project.estimated_value)}
                </div>
              )}
              {project.awarded_amount && (
                <div>
                  <span className="font-medium">Awarded Amount: </span>
                  {formatCurrency(project.awarded_amount)}
                </div>
              )}
              {project.funding_source && (
                <div>
                  <span className="font-medium">Funding Source: </span>
                  {project.funding_source}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Timeline Information */}
        <div className="bg-blue-50 p-3 rounded-lg">
          <h4 className="font-semibold text-blue-800 mb-2 flex items-center text-left">
            <Calendar className="w-4 h-4 mr-1" />
            Timeline
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-left">
            {project.submission_deadline && (
              <div>
                <span className="font-medium">Submission: </span>
                {format(project.submission_deadline, 'MMM dd, yyyy')}
              </div>
            )}
            {project.award_date && (
              <div>
                <span className="font-medium">Award Date: </span>
                {format(project.award_date, 'MMM dd, yyyy')}
              </div>
            )}
            {project.contract_start_date && (
              <div>
                <span className="font-medium">Start: </span>
                {format(project.contract_start_date, 'MMM dd, yyyy')}
              </div>
            )}
            {project.contract_end_date && (
              <div>
                <span className="font-medium">End: </span>
                {format(project.contract_end_date, 'MMM dd, yyyy')}
              </div>
            )}
          </div>
        </div>

        {/* Contact Information */}
        {(project.client_contact_name || project.client_contact_email || project.client_contact_phone) && (
          <div className="bg-purple-50 p-3 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2 flex items-center text-left">
              <User className="w-4 h-4 mr-1" />
              Agency Contact
            </h4>
            <div className="space-y-1 text-sm text-left">
              {project.client_contact_name && (
                <div className="flex items-center">
                  <User className="w-3 h-3 mr-2" />
                  {project.client_contact_name}
                </div>
              )}
              {project.client_contact_email && (
                <div className="flex items-center">
                  <Mail className="w-3 h-3 mr-2" />
                  {project.client_contact_email}
                </div>
              )}
              {project.client_contact_phone && (
                <div className="flex items-center">
                  <Phone className="w-3 h-3 mr-2" />
                  {project.client_contact_phone}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Team & Tags */}
        {(project.assigned_team_members?.length || project.tags?.length || project.project_lead || project.subcontractors) && (
          <div className="bg-gray-50 p-3 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center text-left">
              <Users className="w-4 h-4 mr-1" />
              Team & Tags
            </h4>
            <div className="space-y-2 text-sm text-left">
              {project.project_lead && (
                <div>
                  <span className="font-medium">Project Lead: </span>
                  {project.project_lead}
                </div>
              )}
              {project.assigned_team_members && project.assigned_team_members.length > 0 && (
                <div>
                  <span className="font-medium">Team Members: </span>
                  {project.assigned_team_members.length} assigned
                </div>
              )}
              {project.subcontractors && (
                <div>
                  <span className="font-medium">Subcontractors: </span>
                  {project.subcontractors}
                </div>
              )}
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {project.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Notes */}
        {project.notes && (
          <div className="bg-yellow-50 p-3 rounded-lg">
            <h4 className="font-semibold text-yellow-800 mb-2 text-left">Notes</h4>
            <p className="text-sm text-gray-700 whitespace-pre-wrap text-left">{project.notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectPreviewCard;
