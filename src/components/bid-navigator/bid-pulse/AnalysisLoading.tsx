
import React from 'react';
import { AudioWaveform } from 'lucide-react';

const AnalysisLoading: React.FC = () => {
  return (
    <div className="bg-blue-50/50 p-6 rounded-lg border border-blue-200 flex flex-col items-center justify-center">
      <AudioWaveform className="h-10 w-10 text-[#007bff] animate-pulse mb-4" />
      <h3 className="text-lg font-medium text-[#004aad] mb-2">Analyzing Document Tone</h3>
      <p className="text-sm text-gray-600 text-center mb-2">
        BIDPulse is analyzing your documents to identify tone patterns and recommend style improvements.
      </p>
      <div className="w-full max-w-md bg-gray-200 rounded-full h-2.5 mt-2">
        <div className="bg-[#007bff] h-2.5 rounded-full animate-[pulse_2s_ease-in-out_infinite]" style={{ width: '70%' }}></div>
      </div>
    </div>
  );
};

export default AnalysisLoading;
