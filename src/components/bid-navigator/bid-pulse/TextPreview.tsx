
import React from 'react';
import { Textarea } from '@/components/ui/textarea';
import { transformSampleText } from './utils/toneAnalysis';
import { ToneSettings } from './types';

interface TextPreviewProps {
  sampleText: string;
  setSampleText: (text: string) => void;
  settings: ToneSettings;
}

const TextPreview: React.FC<TextPreviewProps> = ({ sampleText, setSampleText, settings }) => {
  const transformedText = transformSampleText(
    sampleText,
    settings.tone,
    settings.confidence,
    settings.formality,
    settings.creativity
  );

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Preview</label>
        <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="text-sm font-medium mb-2">Original Text:</h3>
          <p className="text-sm text-gray-700 mb-4">{sampleText}</p>
          
          <div className="border-t border-gray-200 pt-3">
            <h3 className="text-sm font-medium mb-2">With BIDPulse Applied:</h3>
            <p className="text-sm text-[#004aad]">{transformedText}</p>
          </div>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Sample Text to Transform</label>
        <Textarea
          value={sampleText}
          onChange={(e) => setSampleText(e.target.value)}
          rows={4}
          placeholder="Enter text to see how BIDPulse would transform it"
        />
      </div>
    </div>
  );
};

export default TextPreview;
