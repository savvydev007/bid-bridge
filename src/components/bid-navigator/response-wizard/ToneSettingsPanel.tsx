
import React from 'react';
import { useBidPulse } from '../bid-pulse/useBidPulse';
import ToneSettings from '../bid-pulse/ToneSettings';
import TextPreview from '../bid-pulse/TextPreview';
import ApplySettingsButton from '../bid-pulse/ApplySettingsButton';
import NoDocumentsAlert from '../bid-pulse/NoDocumentsAlert';
import AnalysisResults from '../bid-pulse/AnalysisResults';
import AnalysisLoading from '../bid-pulse/AnalysisLoading';

const ToneSettingsPanel: React.FC = () => {
  const {
    settings,
    setTone,
    setFormality,
    setConfidence,
    setCreativity,
    sampleText,
    setSampleText,
    isApplied,
    isAnalyzing,
    analyzedToneReport,
    handleApplySettings,
    documentAnalysisComplete,
    uploadedDocuments
  } = useBidPulse();

  return (
    <div className="space-y-4 h-full overflow-y-auto">
      {isAnalyzing ? (
        <AnalysisLoading />
      ) : (
        <>
          {analyzedToneReport && (
            <div className="mb-4">
              <AnalysisResults report={analyzedToneReport} />
            </div>
          )}
          
          {!uploadedDocuments.length && !documentAnalysisComplete && <NoDocumentsAlert />}
          
          <div className="space-y-4">
            <ToneSettings 
              settings={settings}
              setTone={setTone}
              setFormality={setFormality}
              setConfidence={setConfidence}
              setCreativity={setCreativity}
            />
            
            <TextPreview 
              sampleText={sampleText}
              setSampleText={setSampleText}
              settings={settings}
            />
          </div>
          
          <ApplySettingsButton 
            isApplied={isApplied}
            handleApplySettings={handleApplySettings}
          />
        </>
      )}
    </div>
  );
};

export default ToneSettingsPanel;
