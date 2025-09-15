
import React, { useState } from 'react';
import { Download, Check, ChevronRight, Info, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/components/ui/use-toast';

interface ChecklistProps {
  title: string;
  description: string;
  items: string[];
  onExpand?: () => void;
  onDelete?: () => void;
  isCustom?: boolean;
}

const ChecklistCard: React.FC<ChecklistProps> = ({
  title,
  description,
  items,
  onExpand,
  onDelete,
  isCustom = false
}) => {
  const [checkedItems, setCheckedItems] = useState<boolean[]>(new Array(items.length).fill(false));
  const { toast } = useToast();

  const handleItemCheck = (index: number) => {
    const newCheckedItems = [...checkedItems];
    newCheckedItems[index] = !newCheckedItems[index];
    setCheckedItems(newCheckedItems);
  };

  const handleDownload = () => {
    const checklistText = `${title}\n${description}\n\n${items.map((item, index) => `${checkedItems[index] ? '✓' : '☐'} ${item}`).join('\n')}`;
    const blob = new Blob([checklistText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Checklist Downloaded",
      description: "Checklist saved to your downloads folder"
    });
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    }
  };

  const completedItems = checkedItems.filter(Boolean).length;
  const progressPercentage = completedItems / items.length * 100;

  return (
    <Card className="w-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <CardTitle className="text-lg text-[#004aad]">{title}</CardTitle>
              {isCustom && (
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  Custom
                </span>
              )}
            </div>
            <CardDescription className="text-sm text-gray-600">{description}</CardDescription>
          </div>
          
          <div className="flex gap-2 ml-4">
            {isCustom && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDelete}
                className="text-red-600 hover:text-red-800 hover:bg-red-50"
                title="Delete checklist"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Progress Summary */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress: {completedItems}/{items.length} completed</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Click to view and interact with all {items.length} checklist items
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onExpand} 
            className="flex items-center gap-2 text-[#004aad] hover:text-[#003a8c]"
          >
            <span>Open Checklist</span>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChecklistCard;
