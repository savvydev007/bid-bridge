
import React from 'react';
import { FileText, Upload, ExternalLink } from 'lucide-react';

const DocumentPanel: React.FC = () => {
  // Mock shared documents
  const documents = [
    { id: 1, name: 'RFP Response Draft.docx', type: 'document', shared: 'John Smith', time: '10:30 AM' },
    { id: 2, name: 'Technical Requirements.pdf', type: 'pdf', shared: 'You', time: '10:45 AM' },
    { id: 3, name: 'Budget Breakdown.xlsx', type: 'spreadsheet', shared: 'Sarah Johnson', time: '11:15 AM' },
  ];

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'document':
        return <FileText className="h-4 w-4 text-blue-500" />;
      case 'pdf':
        return <FileText className="h-4 w-4 text-red-500" />;
      case 'spreadsheet':
        return <FileText className="h-4 w-4 text-green-500" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b">
        <h3 className="font-medium">Shared Documents</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3">
        <div className="space-y-2">
          {documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md border">
              <div className="flex items-center gap-2">
                {getDocumentIcon(doc.type)}
                <div>
                  <p className="text-sm font-medium">{doc.name}</p>
                  <p className="text-xs text-gray-500">Shared by {doc.shared} • {doc.time}</p>
                </div>
              </div>
              <button className="text-[#007bff] hover:text-[#0056b3]">
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-3 border-t">
        <button className="w-full bg-[#007bff] text-white py-2 rounded-md hover:bg-[#007bff]/90 flex items-center justify-center gap-2">
          <Upload className="h-4 w-4" />
          Share Document
        </button>
      </div>
    </div>
  );
};

export default DocumentPanel;
