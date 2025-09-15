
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
import { Badge } from '@/components/ui/badge';
import { 
  AlertCircle
} from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface TocSectionProps {
  data: any;
}

export const TocSection: React.FC<TocSectionProps> = ({ data }) => {
  return (
    <Card className="border-0 shadow-none">
      <CardTitle className="text-lg mb-4 text-[#004aad]">Solicitation Overview - Table of Contents</CardTitle>
      <CardContent className="p-0">
        {data.tocData && data.tocData.length > 0 ? (
          <div className="space-y-4">
            <div className="bg-[#f8f9fa] p-4 rounded-lg border border-[#e9ecef] mb-4">
              <p className="text-gray-700">
                This table of contents provides a roadmap of the entire solicitation. Use it to navigate the document and ensure you address all required sections in your response. Pay special attention to sections that carry more weight in the evaluation criteria.
              </p>
            </div>
            
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-50">
                  <TableHead className="w-[100px]">Section</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead className="w-[100px] text-right">Page</TableHead>
                  <TableHead className="w-[150px] text-right">Importance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.tocData.map((item: any, index: number) => {
                  // Determine importance based on section title
                  let importance = "Medium";
                  if (item.title.toLowerCase().includes("scope") || 
                      item.title.toLowerCase().includes("requirement") || 
                      item.title.toLowerCase().includes("evaluation")) {
                    importance = "High";
                  } else if (item.title.toLowerCase().includes("appendix") || 
                             item.title.toLowerCase().includes("attachment")) {
                    importance = "Low";
                  }
                  
                  return (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.section}</TableCell>
                      <TableCell>{item.title}</TableCell>
                      <TableCell className="text-right">{item.page || '-'}</TableCell>
                      <TableCell className="text-right">
                        <Badge className={
                          importance === "High" ? "bg-red-100 text-red-800 hover:bg-red-200" :
                          importance === "Medium" ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200" :
                          "bg-green-100 text-green-800 hover:bg-green-200"
                        }>
                          {importance}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            
            <div className="bg-[#f8f9fa] p-4 rounded-lg border border-[#e9ecef] mt-4">
              <h3 className="text-md font-medium text-[#004aad] mb-2">Action Items & Next Steps</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Create a compliance matrix that maps each section to your response</li>
                <li>Pay special attention to high-importance sections marked above</li>
                <li>Assign team members to lead the response for each major section</li>
                <li>Set internal deadlines for drafting responses to each section</li>
              </ul>
            </div>
          </div>
        ) : (
          <Alert className="bg-yellow-50 text-yellow-800">
            <AlertCircle className="h-4 w-4 mr-2" />
            <AlertDescription>
              No table of contents could be extracted from this document. Consider reviewing the original document manually to identify key sections.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};
