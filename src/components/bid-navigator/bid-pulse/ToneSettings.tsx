
import React from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { ToneSettings as ToneSettingsType } from './types';

interface ToneSettingsProps {
  settings: ToneSettingsType;
  setTone: (tone: string) => void;
  setFormality: (value: number[]) => void;
  setConfidence: (value: number[]) => void;
  setCreativity: (value: number[]) => void;
}

const ToneSettings: React.FC<ToneSettingsProps> = ({ 
  settings, 
  setTone, 
  setFormality, 
  setConfidence, 
  setCreativity 
}) => {
  return (
    <div className="space-y-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div>
        <Label htmlFor="tone" className="text-[#004aad] font-medium">Tone</Label>
        <RadioGroup 
          defaultValue={settings.tone} 
          className="flex flex-col space-y-2 mt-2" 
          onValueChange={setTone}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="formal" id="formal" />
            <Label htmlFor="formal" className="cursor-pointer">Formal</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="professional" id="professional" />
            <Label htmlFor="professional" className="cursor-pointer">Professional</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="friendly" id="friendly" />
            <Label htmlFor="friendly" className="cursor-pointer">Friendly</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="casual" id="casual" />
            <Label htmlFor="casual" className="cursor-pointer">Casual</Label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <Label htmlFor="formality" className="text-[#004aad] font-medium">Formality Level</Label>
        <Slider
          id="formality"
          defaultValue={settings.formality}
          max={100}
          step={1}
          onValueChange={setFormality}
          className="mt-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Casual</span>
          <span>Formal</span>
        </div>
      </div>

      <div>
        <Label htmlFor="confidence" className="text-[#004aad] font-medium">Confidence Level</Label>
        <Slider
          id="confidence"
          defaultValue={settings.confidence}
          max={100}
          step={1}
          onValueChange={setConfidence}
          className="mt-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Modest</span>
          <span>Confident</span>
        </div>
      </div>

      <div>
        <Label htmlFor="creativity" className="text-[#004aad] font-medium">Creativity Level</Label>
        <Slider
          id="creativity"
          defaultValue={settings.creativity}
          max={100}
          step={1}
          onValueChange={setCreativity}
          className="mt-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Conservative</span>
          <span>Creative</span>
        </div>
      </div>
    </div>
  );
};

export default ToneSettings;
