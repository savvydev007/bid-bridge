
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Download, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface GeneratedResponseProps {
  title?: string;
  content: string;
  isGenerating: boolean;
  onCopy: () => void;
  onDownload: () => void;
  onFeedback: (isPositive: boolean) => void;
}

const GeneratedResponse: React.FC<GeneratedResponseProps> = ({
  title,
  content,
  isGenerating,
  onCopy,
  onDownload,
  onFeedback
}) => {
  if (isGenerating) {
    return (
      <Card className="border-[#007bff]/20">
        <CardHeader>
          <CardTitle>Generating Response...</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-4/5 h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-3/4 h-4" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!content) {
    return null;
  }

  return (
    <Card className="border-[#007bff]/20">
      <CardHeader>
        <CardTitle className="text-[#004aad]">{title || 'Generated Response'}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm max-w-none">
          {content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        
        <div className="flex justify-between mt-6">
          <div className="space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onCopy}
              className="text-[#007bff] border-[#007bff]/30"
            >
              <Copy className="h-4 w-4 mr-2" /> Copy
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onDownload}
              className="text-[#007bff] border-[#007bff]/30"
            >
              <Download className="h-4 w-4 mr-2" /> Download
            </Button>
          </div>
          
          <div className="space-x-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => onFeedback(true)}
              className="text-green-600"
            >
              <ThumbsUp className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => onFeedback(false)}
              className="text-red-600"
            >
              <ThumbsDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default GeneratedResponse;
