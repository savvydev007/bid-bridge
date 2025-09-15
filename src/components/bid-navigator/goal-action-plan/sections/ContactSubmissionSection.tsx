
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Table, 
  TableHeader, 
  TableRow, 
  TableHead, 
  TableBody, 
  TableCell 
} from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface ContactSubmissionSectionProps {
  data: any;
}

export const ContactSubmissionSection: React.FC<ContactSubmissionSectionProps> = ({ data }) => {
  return (
    <Card className="border-0 shadow-none">
      <CardTitle className="text-lg mb-4 text-[#004aad]">Contact Details & Submission Procedures</CardTitle>
      <CardContent className="p-0 space-y-4">
        {data.contactDetails && data.contactDetails.length > 0 ? (
          <div>
            <div className="bg-[#f8f9fa] p-4 rounded-lg border border-[#e9ecef] mb-4">
              <p className="text-gray-700">
                These are the key contacts for this solicitation. Direct all questions and communications to the appropriate person based on their role. Keep a record of all communications for your files.
              </p>
            </div>
            
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-50">
                  <TableHead>Name/Title</TableHead>
                  <TableHead>Contact Information</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.contactDetails.map((contact: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell>
                      {contact.name}<br/>
                      <span className="text-sm text-gray-500">{contact.title}</span>
                    </TableCell>
                    <TableCell>
                      {contact.email && <div>{contact.email}</div>}
                      {contact.phone && <div>{contact.phone}</div>}
                    </TableCell>
                    <TableCell>{contact.department || '-'}</TableCell>
                    <TableCell className="text-sm">{contact.details || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-[#f8f9fa] p-4 rounded-lg border border-[#e9ecef]">
                <h3 className="text-md font-medium text-[#004aad] mb-2">Key Submission Requirements</h3>
                <ul className="list-disc pl-5">
                  {data.submissionFormat && data.submissionFormat.length > 0 ? (
                    data.submissionFormat.slice(0, 3).map((item: any, index: number) => (
                      <li key={index} className="mb-2 text-left">
                        <span className="font-medium">{item.requirement}:</span> {item.details}
                      </li>
                    ))
                  ) : (
                    <li className="text-left">No specific submission format details were extracted. Check the original document.</li>
                  )}
                </ul>
              </div>
              
              <div className="bg-[#f8f9fa] p-4 rounded-lg border border-[#e9ecef]">
                <h3 className="text-md font-medium text-[#004aad] mb-2">Action Items & Next Steps</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li className="text-left">Save all contact information for future communications</li>
                  <li className="text-left">Review submission requirements carefully and create a checklist</li>
                  <li className="text-left">Direct questions to the appropriate contact based on subject matter</li>
                  <li className="text-left">Track all communications and keep records of responses received</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <Alert className="bg-yellow-50 text-yellow-800">
            <AlertCircle className="h-4 w-4 mr-2" />
            <AlertDescription>
              No contact details were extracted from this document. Review the original solicitation to identify the appropriate contacts and submission procedures.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};
