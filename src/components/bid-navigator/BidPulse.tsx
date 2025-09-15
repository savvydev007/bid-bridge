
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useBidPulse } from './bid-pulse/useBidPulse';
import AnalysisLoading from './bid-pulse/AnalysisLoading';
import AnalysisResults from './bid-pulse/AnalysisResults';
import NoDocumentsAlert from './bid-pulse/NoDocumentsAlert';
import ToneSettings from './bid-pulse/ToneSettings';
import TextPreview from './bid-pulse/TextPreview';
import ApplySettingsButton from './bid-pulse/ApplySettingsButton';

const BidPulse: React.FC = () => {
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
    <Card>
      <CardHeader>
        <CardTitle>BIDPulse</CardTitle>
        <CardDescription>
          Customize the tone and style of your proposal to match your audience
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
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
      </CardContent>
    </Card>
  );
};

export default BidPulse;
