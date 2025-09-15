
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StylePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStyle: string;
  onSelectStyle: (style: 'elegant' | 'professional' | 'standard' | 'basic') => void;
}

const StylePreviewModal: React.FC<StylePreviewModalProps> = ({
  isOpen,
  onClose,
  currentStyle,
  onSelectStyle
}) => {
  const mockContent = {
    title: "Executive Summary",
    content: [
      "ABC Construction Company is pleased to submit our proposal for the Municipal Building Renovation Project. With over 15 years of experience in government construction projects, we bring proven expertise and reliability to this critical infrastructure initiative.",
      "Our team has successfully completed 47 similar municipal projects, consistently delivering on time and within budget. We understand the unique requirements of public sector construction and are committed to providing exceptional value to the community."
    ]
  };

  const styles = [
    {
      id: 'basic',
      name: 'Basic',
      description: 'Plain-text format, optimized for maximum compatibility'
    },
    {
      id: 'standard',
      name: 'Standard', 
      description: 'Practical, traditional layout used for government RFPs'
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Clean, formal, and minimal with structured headers'
    },
    {
      id: 'elegant',
      name: 'Elegant',
      description: 'Sleek, modern formatting with light decorative accents'
    }
  ];

  const getStyleClasses = (styleId: string) => {
    switch (styleId) {
      case 'basic':
        return {
          container: 'bg-white border border-gray-300 p-4',
          title: 'font-bold text-base mb-3 text-black',
          content: 'text-sm text-black leading-relaxed font-mono',
          paragraph: 'mb-2'
        };
      case 'standard':
        return {
          container: 'bg-white border-2 border-gray-400 p-6',
          title: 'font-bold text-lg mb-4 text-black border-b border-gray-300 pb-2',
          content: 'text-sm text-black leading-normal',
          paragraph: 'mb-3'
        };
      case 'professional':
        return {
          container: 'bg-white border border-gray-200 shadow-sm p-6',
          title: 'font-semibold text-lg mb-4 text-[#004aad] border-l-4 border-[#004aad] pl-3',
          content: 'text-sm text-gray-800 leading-relaxed',
          paragraph: 'mb-4'
        };
      case 'elegant':
        return {
          container: 'bg-gradient-to-br from-white to-gray-50 border border-gray-200 shadow-lg p-8 rounded-lg',
          title: 'font-light text-xl mb-6 text-[#004aad] border-b-2 border-[#ffd700] pb-3',
          content: 'text-sm text-gray-700 leading-loose font-light',
          paragraph: 'mb-5'
        };
      default:
        return {
          container: 'bg-white border border-gray-300 p-4',
          title: 'font-bold text-base mb-3 text-black',
          content: 'text-sm text-black leading-relaxed font-mono',
          paragraph: 'mb-2'
        };
    }
  };

  const handleSelectStyle = (styleId: string) => {
    onSelectStyle(styleId as 'elegant' | 'professional' | 'standard' | 'basic');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] bg-white">
        <DialogHeader className="bg-white">
          <DialogTitle className="text-xl text-[#004aad]">Compare Document Styles</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="h-[70vh] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 bg-white">
            {styles.map((style) => {
              const styleClasses = getStyleClasses(style.id);
              const isSelected = currentStyle === style.id;
              
              return (
                <Card key={style.id} className={`border-2 bg-white ${isSelected ? 'border-[#004aad]' : 'border-gray-200'}`}>
                  <CardHeader className="pb-3 bg-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base font-medium text-[#004aad]">
                          {style.name}
                        </CardTitle>
                        <p className="text-xs text-gray-600 mt-1">{style.description}</p>
                      </div>
                      {isSelected && (
                        <div className="bg-[#004aad] text-white text-xs px-2 py-1 rounded">
                          Current
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4 bg-white">
                    {/* Style Preview */}
                    <div className={styleClasses.container}>
                      <h3 className={styleClasses.title}>
                        {mockContent.title}
                      </h3>
                      <div className={styleClasses.content}>
                        {mockContent.content.map((paragraph, index) => (
                          <p key={index} className={styleClasses.paragraph}>
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                    
                    {/* Select Button */}
                    <Button
                      onClick={() => handleSelectStyle(style.id)}
                      variant={isSelected ? "default" : "outline"}
                      className={`w-full ${isSelected ? 'bg-[#004aad] hover:bg-[#003b8e] text-white' : 'border-[#004aad] text-[#004aad] hover:bg-[#004aad] hover:text-white'}`}
                    >
                      {isSelected ? 'Selected Style' : 'Select This Style'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default StylePreviewModal;
