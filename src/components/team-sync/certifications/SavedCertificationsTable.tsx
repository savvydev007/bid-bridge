import React from 'react';
import { XCircle, LoaderCircle, Award, BadgeCheck } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Certification } from '@/hooks/certifications/use-certifications';

interface SavedCertificationsTableProps {
  certifications: Certification[] | null | undefined;
  isLoading: boolean;
  onDelete: (id: string) => void;
}

const SavedCertificationsTable: React.FC<SavedCertificationsTableProps> = ({ 
  certifications, 
  isLoading, 
  onDelete 
}) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-20">
        <LoaderCircle className="w-6 h-6 animate-spin text-[#004aad]" />
        <span className="ml-2">Loading certifications...</span>
      </div>
    );
  }

  if (!certifications || certifications.length === 0) {
    return (
      <div className="text-center py-8 border border-dashed rounded-md">
        <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">No certifications saved yet.</p>
        <p className="text-sm text-gray-400">Add certifications using the form above</p>
      </div>
    );
  }

  return (
    <div className="border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Certification Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>ID Number</TableHead>
            <TableHead>Issue Date</TableHead>
            <TableHead>Expiration</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {certifications.map((cert) => (
            <TableRow key={cert.id}>
              <TableCell className="font-medium">{cert.name}</TableCell>
              <TableCell>{cert.type || '-'}</TableCell>
              <TableCell>{cert.certification_id || '-'}</TableCell>
              <TableCell>{cert.issue_date ? format(new Date(cert.issue_date), 'PP') : '-'}</TableCell>
              <TableCell>{cert.expiration_date ? format(new Date(cert.expiration_date), 'PP') : '-'}</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(cert.id!)}
                  className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                >
                  <XCircle className="h-4 w-4" />
                  <span className="sr-only">Delete</span>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default SavedCertificationsTable;
