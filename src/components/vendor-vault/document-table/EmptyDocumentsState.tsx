
import React from 'react';
import { FileQuestion } from 'lucide-react';

const EmptyDocumentsState: React.FC = () => {
  return (
    <div className="text-center py-12 border rounded-lg bg-gray-50">
      <div className="flex flex-col items-center">
        <FileQuestion className="h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-700">No documents found</h3>
        <p className="text-sm text-gray-500 max-w-md mt-2">
          Get started by uploading your first document. Store capability statements, past proposals, 
          certifications, and more in your secure VendorVault.
        </p>
      </div>
    </div>
  );
};

export default EmptyDocumentsState;
