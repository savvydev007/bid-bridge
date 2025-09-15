
import React, { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Mic, MicOff, Volume2, VolumeX, Settings, TestTube } from 'lucide-react';
import { toast } from 'sonner';

interface DeviceSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  backgroundBlurred: boolean;
  onToggleBackgroundBlur: () => void;
}

const DeviceSettingsPanel: React.FC<DeviceSettingsProps> = ({
  isOpen,
  onClose,
  backgroundBlurred,
  onToggleBackgroundBlur
}) => {
  const [devices, setDevices] = useState<{
    cameras: MediaDeviceInfo[];
    microphones: MediaDeviceInfo[];
    speakers: MediaDeviceInfo[];
  }>({
    cameras: [],
    microphones: [],
    speakers: []
  });

  const [selectedDevices, setSelectedDevices] = useState({
    camera: '',
    microphone: '',
    speaker: ''
  });

  const [volumes, setVolumes] = useState({
    input: 75,
    output: 75
  });

  const [isTesting, setIsTesting] = useState({
    microphone: false,
    speaker: false
  });

  const [microphoneLevel, setMicrophoneLevel] = useState(0);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Load available devices
  useEffect(() => {
    const loadDevices = async () => {
      try {
        const deviceList = await navigator.mediaDevices.enumerateDevices();
        
        const cameras = deviceList.filter(device => device.kind === 'videoinput');
        const microphones = deviceList.filter(device => device.kind === 'audioinput');
        const speakers = deviceList.filter(device => device.kind === 'audiooutput');

        setDevices({ cameras, microphones, speakers });

        // Set default devices if available
        if (cameras.length > 0 && !selectedDevices.camera) {
          setSelectedDevices(prev => ({ ...prev, camera: cameras[0].deviceId }));
        }
        if (microphones.length > 0 && !selectedDevices.microphone) {
          setSelectedDevices(prev => ({ ...prev, microphone: microphones[0].deviceId }));
        }
        if (speakers.length > 0 && !selectedDevices.speaker) {
          setSelectedDevices(prev => ({ ...prev, speaker: speakers[0].deviceId }));
        }
      } catch (error) {
        console.error('Error loading devices:', error);
        toast.error('Failed to load audio/video devices');
      }
    };

    if (isOpen) {
      loadDevices();
    }
  }, [isOpen]);

  // Cleanup audio resources when dialog closes
  useEffect(() => {
    if (!isOpen) {
      stopMicrophoneTest();
    }
  }, [isOpen]);

  const stopMicrophoneTest = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(track => track.stop());
      micStreamRef.current = null;
    }

    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    analyserRef.current = null;
    setMicrophoneLevel(0);
    setIsTesting(prev => ({ ...prev, microphone: false }));
  };

  const testMicrophone = async () => {
    if (isTesting.microphone) {
      stopMicrophoneTest();
      return;
    }

    try {
      setIsTesting(prev => ({ ...prev, microphone: true }));

      // Get microphone stream
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: selectedDevices.microphone ? { exact: selectedDevices.microphone } : undefined,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      micStreamRef.current = stream;

      // Create audio context and analyser for level detection
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);

      analyserRef.current.fftSize = 256;
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      // Animate microphone level indicator
      const updateLevel = () => {
        if (!analyserRef.current) return;

        analyserRef.current.getByteFrequencyData(dataArray);
        
        // Calculate average volume level
        const average = dataArray.reduce((sum, value) => sum + value, 0) / bufferLength;
        const normalizedLevel = Math.min(100, (average / 255) * 100);
        
        setMicrophoneLevel(normalizedLevel);
        
        if (isTesting.microphone) {
          animationFrameRef.current = requestAnimationFrame(updateLevel);
        }
      };

      updateLevel();
      toast.success('Microphone test started - speak to see levels');

    } catch (error) {
      console.error('Error testing microphone:', error);
      toast.error('Failed to access microphone');
      setIsTesting(prev => ({ ...prev, microphone: false }));
    }
  };

  const testSpeaker = async () => {
    if (isTesting.speaker) {
      setIsTesting(prev => ({ ...prev, speaker: false }));
      return;
    }

    try {
      setIsTesting(prev => ({ ...prev, speaker: true }));
      
      // Create a simple test tone
      const audioContext = new AudioContext();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(440, audioContext.currentTime); // A4 note
      gainNode.gain.setValueAtTime(volumes.output / 100 * 0.3, audioContext.currentTime); // Reduced volume

      oscillator.start();
      
      // Stop after 1 second
      setTimeout(() => {
        oscillator.stop();
        audioContext.close();
        setIsTesting(prev => ({ ...prev, speaker: false }));
      }, 1000);

      toast.success('Playing test tone');
    } catch (error) {
      console.error('Error testing speaker:', error);
      toast.error('Failed to test speaker');
      setIsTesting(prev => ({ ...prev, speaker: false }));
    }
  };

  const handleDeviceChange = (type: 'camera' | 'microphone' | 'speaker', deviceId: string) => {
    setSelectedDevices(prev => ({
      ...prev,
      [type]: deviceId
    }));
  };

  const handleVolumeChange = (type: 'input' | 'output', value: number[]) => {
    setVolumes(prev => ({
      ...prev,
      [type]: value[0]
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-white border border-gray-200 shadow-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Device Settings
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Camera Settings */}
          <div>
            <Label className="text-sm font-medium text-gray-700">Camera</Label>
            <Select
              value={selectedDevices.camera}
              onValueChange={(value) => handleDeviceChange('camera', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select camera" />
              </SelectTrigger>
              <SelectContent>
                {devices.cameras.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId}>
                    {device.label || `Camera ${device.deviceId.slice(0, 8)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Microphone Settings */}
          <div>
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-gray-700">Microphone</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={testMicrophone}
                className={`flex items-center gap-2 ${isTesting.microphone ? 'bg-red-50 border-red-200' : ''}`}
              >
                {isTesting.microphone ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {isTesting.microphone ? 'Stop Test' : 'Test Mic'}
              </Button>
            </div>
            
            <Select
              value={selectedDevices.microphone}
              onValueChange={(value) => handleDeviceChange('microphone', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select microphone" />
              </SelectTrigger>
              <SelectContent>
                {devices.microphones.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId}>
                    {device.label || `Microphone ${device.deviceId.slice(0, 8)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Microphone Level Indicator */}
            {isTesting.microphone && (
              <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Mic className="h-4 w-4 text-gray-600" />
                  <div className="flex-1">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 transition-all duration-100 ease-out"
                        style={{ width: `${microphoneLevel}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-gray-600 w-10">{Math.round(microphoneLevel)}%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Speak into your microphone to test audio levels</p>
              </div>
            )}
          </div>

          {/* Speaker Settings */}
          <div>
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-gray-700">Speaker</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={testSpeaker}
                className={`flex items-center gap-2 ${isTesting.speaker ? 'bg-blue-50 border-blue-200' : ''}`}
              >
                {isTesting.speaker ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                {isTesting.speaker ? 'Testing...' : 'Test Speaker'}
              </Button>
            </div>
            
            <Select
              value={selectedDevices.speaker}
              onValueChange={(value) => handleDeviceChange('speaker', value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select speaker" />
              </SelectTrigger>
              <SelectContent>
                {devices.speakers.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId}>
                    {device.label || `Speaker ${device.deviceId.slice(0, 8)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Volume Controls */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Mic className="h-4 w-4" />
                  Input Volume
                </Label>
                <span className="text-sm text-gray-500">{volumes.input}%</span>
              </div>
              <div className="px-1">
                <Slider
                  value={[volumes.input]}
                  onValueChange={(value) => handleVolumeChange('input', value)}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Volume2 className="h-4 w-4" />
                  Output Volume
                </Label>
                <span className="text-sm text-gray-500">{volumes.output}%</span>
              </div>
              <div className="px-1">
                <Slider
                  value={[volumes.output]}
                  onValueChange={(value) => handleVolumeChange('output', value)}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Background Blur Toggle */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <Label className="text-sm font-medium text-gray-700">Background Blur</Label>
              <p className="text-xs text-gray-500">Blur your background during video calls</p>
            </div>
            <Switch
              checked={backgroundBlurred}
              onCheckedChange={onToggleBackgroundBlur}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={onClose} className="bg-[#007bff] hover:bg-[#0056b3]">
              Apply Settings
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeviceSettingsPanel;
