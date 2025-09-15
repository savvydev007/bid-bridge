
import React, { useState, useRef, useEffect } from 'react';

interface FloatingCameraProps {
  cameraRef: React.RefObject<HTMLVideoElement>;
  stream: MediaStream | null;
  isVisible: boolean;
  isCameraEnabled: boolean;
  renderTrigger?: number;
}

const FloatingCamera: React.FC<FloatingCameraProps> = ({
  cameraRef,
  stream,
  isVisible,
  isCameraEnabled,
  renderTrigger = 0
}) => {
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; startPosX: number; startPosY: number }>({
    startX: 0,
    startY: 0,
    startPosX: 0,
    startPosY: 0
  });

  // Assign stream to floating camera video element with validation
  useEffect(() => {
    const videoElement = cameraRef.current;
    if (!videoElement || !isVisible) return;

    console.log('📹 FloatingCamera stream assignment:', {
      hasStream: !!stream,
      streamId: stream?.id,
      isActive: stream?.active,
      videoTracks: stream?.getVideoTracks().length || 0,
      isVisible,
      renderTrigger
    });

    if (stream && stream.active && stream.getVideoTracks().length > 0) {
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack.readyState === 'live') {
        console.log('✅ Assigning stream to floating camera');
        videoElement.srcObject = stream;
        videoElement.play().catch(err => 
          console.warn('Floating camera play failed:', err)
        );
      } else {
        console.warn('⚠️ Floating camera - video track not live:', videoTrack.readyState);
      }
    } else {
      console.log('🧹 Clearing floating camera stream');
      videoElement.srcObject = null;
    }
  }, [stream, cameraRef, isVisible, renderTrigger]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startPosX: position.x,
      startPosY: position.y
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - dragRef.current.startX;
    const deltaY = e.clientY - dragRef.current.startY;
    
    const newX = Math.max(0, Math.min(window.innerWidth - 200, dragRef.current.startPosX + deltaX));
    const newY = Math.max(0, Math.min(window.innerHeight - 150, dragRef.current.startPosY + deltaY));
    
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Only show floating camera during screen sharing
  if (!isVisible) return null;

  return (
    <div
      className="fixed z-50 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden border-2 border-white shadow-lg cursor-move select-none"
      style={{ left: position.x, top: position.y }}
      onMouseDown={(e) => {
        e.preventDefault();
        setIsDragging(true);
        dragRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          startPosX: position.x,
          startPosY: position.y
        };
      }}
      onMouseMove={(e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - dragRef.current.startX;
        const deltaY = e.clientY - dragRef.current.startY;
        const newX = Math.max(0, Math.min(window.innerWidth - 200, dragRef.current.startPosX + deltaX));
        const newY = Math.max(0, Math.min(window.innerHeight - 150, dragRef.current.startPosY + deltaY));
        setPosition({ x: newX, y: newY });
      }}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
    >
      {isCameraEnabled && stream && stream.active ? (
        <video
          ref={cameraRef}
          autoPlay
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ transform: 'scaleX(-1)' }}
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full bg-gray-700">
          <div className="text-center">
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-1">
              <span className="text-xs font-semibold text-white">You</span>
            </div>
            <p className="text-xs text-gray-300">Camera off</p>
          </div>
        </div>
      )}
      
      <div className="absolute top-1 right-1 bg-black bg-opacity-50 rounded px-1">
        <span className="text-xs text-white">You</span>
      </div>
    </div>
  );
};

export default FloatingCamera;
