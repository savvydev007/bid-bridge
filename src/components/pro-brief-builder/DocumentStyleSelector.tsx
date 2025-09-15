
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Palette, Eye } from 'lucide-react';
import StylePreviewModal from './StylePreviewModal';

interface DocumentStyleSelectorProps {
  documentStyle: 'elegant' | 'professional' | 'standard' | 'basic';
  onStyleChange: (style: 'elegant' | 'professional' | 'standard' | 'basic') => void;
  onPreviewClick: () => void;
}

const DocumentStyleSelector: React.FC<DocumentStyleSelectorProps> = ({
  documentStyle,
  onStyleChange,
  onPreviewClick
}) => {
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const styleDescriptions = {
    elegant: 'sleek, modern formatting with light decorative accents',
    professional: 'clean, formal, and minimal with structured headers',
    standard: 'practical, traditional layout used for government RFPs',
    basic: 'plain-text format, optimized for maximum compatibility'
  };

  const handlePreviewClick = () => {
    setShowPreviewModal(true);
  };

  const handleStyleSelectFromModal = (style: 'elegant' | 'professional' | 'standard' | 'basic') => {
    onStyleChange(style);
    setShowPreviewModal(false);
  };

  return (
    <>
      <Card className="border border-gray-200 shadow-sm">
        <CardHeader className="bg-gradient-to-b from-[#f0f7ff] to-transparent">
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-[#004aad]" />
            <CardTitle className="text-[#004aad] text-xl">Select Your Document Style</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex gap-3">
              <Select value={documentStyle} onValueChange={onStyleChange}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Choose a document style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">
                    <div className="text-left">
                      <div className="font-medium">Basic</div>
                      <div className="text-sm text-gray-600">plain-text format, optimized for maximum compatibility</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="standard">
                    <div className="text-left">
                      <div className="font-medium">Standard</div>
                      <div className="text-sm text-gray-600">practical, traditional layout used for government RFPs</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="professional">
                    <div className="text-left">
                      <div className="font-medium">Professional</div>
                      <div className="text-sm text-gray-600">clean, formal, and minimal with structured headers</div>
                    </div>
                  </SelectItem>
                  <SelectItem value="elegant">
                    <div className="text-left">
                      <div className="font-medium">Elegant</div>
                      <div className="text-sm text-gray-600">sleek, modern formatting with light decorative accents</div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                onClick={handlePreviewClick}
                variant="outline"
                className="border-[#004aad] text-[#004aad] hover:bg-[#004aad] hover:text-white"
              >
                <Eye className="mr-2 h-4 w-4" />
                Preview Styles
              </Button>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-700 text-left">
                <strong>Selected Style:</strong> {documentStyle.charAt(0).toUpperCase() + documentStyle.slice(1)} - {styleDescriptions[documentStyle]}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <StylePreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        currentStyle={documentStyle}
        onSelectStyle={handleStyleSelectFromModal}
      />
    </>
  );
};

export default DocumentStyleSelector;
