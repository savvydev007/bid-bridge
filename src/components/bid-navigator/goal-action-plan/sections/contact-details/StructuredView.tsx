
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { User, Mail, Phone, Calendar, Building, Link, FileText } from 'lucide-react';
import { GapSectionProps, ContactDetailsData } from '../types';

export const StructuredView: React.FC<{ contactData: ContactDetailsData, isLoading?: boolean }> = ({ 
  contactData,
  isLoading = false 
}) => {
  return (
    <div className="space-y-6">
      <Card className="border border-blue-100">
        <CardContent className="p-4">
          <h3 className="text-md font-medium text-[#004aad] mb-3">Official Contact Information</h3>
          {contactData.contacts.length > 0 ? (
            <div className="space-y-4">
              {contactData.contacts.map((contact, index) => (
                <div key={index} className="bg-gray-50 p-3 rounded-md border border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-start">
                      <User className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-gray-500">Name:</p>
                        <p className="font-medium">{contact.name}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <FileText className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-gray-500">Title:</p>
                        <p className="font-medium">{contact.title}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Mail className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-gray-500">Email:</p>
                        <p className="font-medium">{contact.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Phone className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
                      <div>
                        <p className="text-xs font-medium text-gray-500">Phone:</p>
                        <p className="font-medium">{contact.phone}</p>
                      </div>
                    </div>
                    {contact.department && (
                      <div className="flex items-start">
                        <Building className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">Department:</p>
                          <p className="font-medium">{contact.department}</p>
                        </div>
                      </div>
                    )}
                    {contact.details && (
                      <div className="col-span-2 flex items-start">
                        <FileText className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">Additional Details:</p>
                          <p className="font-medium">{contact.details}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">No contact information available in the solicitation document.</p>
          )}
        </CardContent>
      </Card>

      <QuestionSubmissionCard 
        questionProcess={contactData.questionProcess}
        questionDeadline={contactData.questionDeadline}
        responseTimeline={contactData.responseTimeline}
      />

      <SubmissionInstructionsCard 
        submissionMethod={contactData.submissionMethod}
        submissionLocation={contactData.submissionLocation}
      />

      <ElectronicAccessCard 
        electronicLink={contactData.electronicLink}
      />
    </div>
  );
};

// Component for Question Submission Process
const QuestionSubmissionCard: React.FC<{
  questionProcess: string | null;
  questionDeadline: string | null;
  responseTimeline: string | null;
}> = ({ questionProcess, questionDeadline, responseTimeline }) => (
  <Card className="border border-blue-100">
    <CardContent className="p-4">
      <h3 className="text-md font-medium text-[#004aad] mb-3">Question Submission Process</h3>
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-start">
          <FileText className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-gray-500">Process:</p>
            <p className="text-sm text-gray-700">
              {questionProcess || "Not specified in the solicitation document."}
            </p>
          </div>
        </div>
        <div className="flex items-start">
          <Calendar className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-gray-500">Question Deadline:</p>
            <p className="text-sm text-gray-700">
              {questionDeadline || "Not specified in the solicitation document."}
            </p>
          </div>
        </div>
        <div className="flex items-start">
          <Calendar className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-gray-500">Response Timeline:</p>
            <p className="text-sm text-gray-700">
              {responseTimeline || "Not specified in the solicitation document."}
            </p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

// Component for Submission Instructions
const SubmissionInstructionsCard: React.FC<{
  submissionMethod: string | null;
  submissionLocation: string | null;
}> = ({ submissionMethod, submissionLocation }) => (
  <Card className="border border-blue-100">
    <CardContent className="p-4">
      <h3 className="text-md font-medium text-[#004aad] mb-3">Submission Instructions</h3>
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-start">
          <FileText className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-gray-500">Method:</p>
            <p className="text-sm text-gray-700">
              {submissionMethod || "Not specified in the solicitation document."}
            </p>
          </div>
        </div>
        <div className="flex items-start">
          <Building className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
          <div>
            <p className="text-xs font-medium text-gray-500">Location:</p>
            <p className="text-sm text-gray-700">
              {submissionLocation || "Not specified in the solicitation document."}
            </p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

// Component for Electronic Access
const ElectronicAccessCard: React.FC<{
  electronicLink: string | null;
}> = ({ electronicLink }) => (
  <Card className="border border-blue-100">
    <CardContent className="p-4">
      <h3 className="text-md font-medium text-[#004aad] mb-3">Electronic Access</h3>
      <div className="flex items-start">
        <Link className="h-5 w-5 text-[#007bff] mr-2 mt-0.5" />
        <div>
          <p className="text-xs font-medium text-gray-500">Electronic Link:</p>
          {electronicLink ? (
            <a 
              href={electronicLink.startsWith('http') ? electronicLink : `https://${electronicLink}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              {electronicLink}
            </a>
          ) : (
            <p className="text-sm text-gray-700">Not specified in the solicitation document.</p>
          )}
        </div>
      </div>
    </CardContent>
  </Card>
);
