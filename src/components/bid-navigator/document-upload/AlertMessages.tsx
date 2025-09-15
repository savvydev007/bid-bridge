
import React from 'react';
import { AlertCircle, CheckCircle, WifiOff } from 'lucide-react';

interface AlertMessagesProps {
  showStorageNotice: boolean;
  documentsCount: number;
  networkError: boolean;
}

const AlertMessages: React.FC<AlertMessagesProps> = ({
  showStorageNotice,
  documentsCount,
  networkError
}) => {
  if (!showStorageNotice && !networkError) {
    return null;
  }
  
  return (
    <div className="space-y-3">
      {showStorageNotice && documentsCount > 0 && (
        <div className="bg-blue-50 p-3 rounded-md border border-blue-100 flex items-start">
          <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-blue-700">
            {documentsCount === 1 
              ? '1 previously uploaded document has been loaded from your browser storage.' 
              : `${documentsCount} previously uploaded documents have been loaded from your browser storage.`}
          </p>
        </div>
      )}
      
      {networkError && (
        <div className="bg-yellow-50 p-3 rounded-md border border-yellow-100 flex items-start">
          <WifiOff className="h-5 w-5 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-yellow-800">Connection issues detected</p>
            <p className="text-xs text-yellow-700 mt-1">
              You can continue to upload documents, but some features may be limited until your connection is restored.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertMessages;
