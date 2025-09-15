
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Mic, Volume2 } from 'lucide-react';

interface DeviceSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

const DeviceSettings: React.FC<DeviceSettingsProps> = ({ isOpen, onClose }) => {
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [speakerDevices, setSpeakerDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedCamera, setSelectedCamera] = useState('');
  const [selectedMic, setSelectedMic] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState('');
  const [inputVolume, setInputVolume] = useState([75]);
  const [outputVolume, setOutputVolume] = useState([75]);
  const [isTesting, setIsTesting] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const testAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      getDevices();
    }
    return () => {
      // Cleanup when component unmounts or dialog closes
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [isOpen]);

  const getDevices = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      setAudioDevices(devices.filter(device => device.kind === 'audioinput'));
      setVideoDevices(devices.filter(device => device.kind === 'videoinput'));
      setSpeakerDevices(devices.filter(device => device.kind === 'audiooutput'));
      
      // Set default selections
      const defaultCamera = devices.find(device => device.kind === 'videoinput');
      const defaultMic = devices.find(device => device.kind === 'audioinput');
      const defaultSpeaker = devices.find(device => device.kind === 'audiooutput');
      
      if (defaultCamera) setSelectedCamera(defaultCamera.deviceId);
      if (defaultMic) setSelectedMic(defaultMic.deviceId);
      if (defaultSpeaker) setSelectedSpeaker(defaultSpeaker.deviceId);
    } catch (error) {
      console.error('Error getting devices:', error);
    }
  };

  const testMicrophone = async () => {
    if (isTesting) {
      // Stop testing
      setIsTesting(false);
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach(track => track.stop());
        micStreamRef.current = null;
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      return;
    }

    try {
      setIsTesting(true);
      
      // Get microphone stream
      const constraints = {
        audio: selectedMic ? { deviceId: { exact: selectedMic } } : true,
        video: false
      };
      
      micStreamRef.current = await navigator.mediaDevices.getUserMedia(constraints);
      
      // Create audio context and analyser
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      
      const source = audioContextRef.current.createMediaStreamSource(micStreamRef.current);
      source.connect(analyserRef.current);
      
      // Create feedback loop for testing (play back mic input)
      const destination = audioContextRef.current.createMediaStreamDestination();
      source.connect(destination);
      
      // Create audio element to play the feedback
      testAudioRef.current = new Audio();
      testAudioRef.current.srcObject = destination.stream;
      testAudioRef.current.volume = outputVolume[0] / 100;
      testAudioRef.current.play();
      
      console.log('Microphone test started - you should hear your voice');
      
    } catch (error) {
      console.error('Error testing microphone:', error);
      setIsTesting(false);
    }
  };

  const testSpeaker = () => {
    // Play a test tone
    if (audioContextRef.current) {
      const oscillator = audioContextRef.current.createOscillator();
      const gainNode = audioContextRef.current.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);
      
      oscillator.frequency.setValueAtTime(440, audioContextRef.current.currentTime); // A4 note
      gainNode.gain.setValueAtTime(0.1, audioContextRef.current.currentTime);
      
      oscillator.start();
      oscillator.stop(audioContextRef.current.currentTime + 0.5); // Play for 0.5 seconds
    } else {
      // Fallback: create new audio context for speaker test
      const tempAudioContext = new AudioContext();
      const oscillator = tempAudioContext.createOscillator();
      const gainNode = tempAudioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(tempAudioContext.destination);
      
      oscillator.frequency.setValueAtTime(440, tempAudioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1 * (outputVolume[0] / 100), tempAudioContext.currentTime);
      
      oscillator.start();
      oscillator.stop(tempAudioContext.currentTime + 0.5);
      
      setTimeout(() => tempAudioContext.close(), 1000);
    }
  };

  const handleApplySettings = () => {
    // Apply the settings (this would typically involve updating the media service)
    console.log('Applying settings:', {
      camera: selectedCamera,
      microphone: selectedMic,
      speaker: selectedSpeaker,
      inputVolume: inputVolume[0],
      outputVolume: outputVolume[0]
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white border border-gray-200 shadow-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="p-2 bg-gray-100 rounded-lg">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            Device Settings
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Camera Section */}
          <div className="space-y-3">
            <h3 className="font-medium">Camera</h3>
            <Select value={selectedCamera} onValueChange={setSelectedCamera}>
              <SelectTrigger className="bg-white border border-gray-300">
                <SelectValue placeholder="Select camera" />
              </SelectTrigger>
              <SelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {videoDevices.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId} className="hover:bg-gray-100">
                    {device.label || `Camera ${device.deviceId.slice(0, 8)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Microphone Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Microphone</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={testMicrophone}
                className={`${isTesting ? 'bg-red-50 border-red-200 text-red-700' : 'bg-white border-gray-300'}`}
              >
                <Mic className="h-4 w-4 mr-2" />
                {isTesting ? 'Stop Test' : 'Test Mic'}
              </Button>
            </div>
            <Select value={selectedMic} onValueChange={setSelectedMic}>
              <SelectTrigger className="bg-white border border-gray-300">
                <SelectValue placeholder="Select microphone" />
              </SelectTrigger>
              <SelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {audioDevices.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId} className="hover:bg-gray-100">
                    {device.label || `Microphone ${device.deviceId.slice(0, 8)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Speaker Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Speaker</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={testSpeaker}
                className="bg-white border-gray-300"
              >
                <Volume2 className="h-4 w-4 mr-2" />
                Test Speaker
              </Button>
            </div>
            <Select value={selectedSpeaker} onValueChange={setSelectedSpeaker}>
              <SelectTrigger className="bg-white border border-gray-300">
                <SelectValue placeholder="Select speaker" />
              </SelectTrigger>
              <SelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                {speakerDevices.map((device) => (
                  <SelectItem key={device.deviceId} value={device.deviceId} className="hover:bg-gray-100">
                    {device.label || `Speaker ${device.deviceId.slice(0, 8)}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Volume Controls */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Input Volume</label>
                <span className="text-sm text-gray-500">{inputVolume[0]}%</span>
              </div>
              <Slider
                value={inputVolume}
                onValueChange={setInputVolume}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Output Volume</label>
                <span className="text-sm text-gray-500">{outputVolume[0]}%</span>
              </div>
              <Slider
                value={outputVolume}
                onValueChange={(value) => {
                  setOutputVolume(value);
                  if (testAudioRef.current) {
                    testAudioRef.current.volume = value[0] / 100;
                  }
                }}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleApplySettings} className="flex-1">
              Apply Settings
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeviceSettings;
