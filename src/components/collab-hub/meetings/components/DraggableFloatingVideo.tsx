import React, { useState, useRef, useEffect } from 'react';

interface DraggableFloatingVideoProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  localStream: MediaStream | null;
  isVisible: boolean;
}

const DraggableFloatingVideo: React.FC<DraggableFloatingVideoProps> = ({
  videoRef,
  localStream,
  isVisible
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isInitialized, setIsInitialized] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize position to top right
  useEffect(() => {
    if (!isInitialized && containerRef.current && isVisible) {
      const rect = containerRef.current.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      
      setPosition({
        x: windowWidth - rect.width - 16, // 16px from right edge
        y: 16 // 16px from top
      });
      setIsInitialized(true);
    }
  }, [isInitialized, isVisible]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left mouse button
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;

    // Keep video within viewport bounds
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const maxX = window.innerWidth - rect.width;
      const maxY = window.innerHeight - rect.height;
      
      setPosition({
        x: Math.max(0, Math.min(maxX, newX)),
        y: Math.max(0, Math.min(maxY, newY))
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragStart]);

  if (!isVisible || !localStream) {
    return null;
  }

  const containerStyle = isInitialized 
    ? {
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'none'
      }
    : {
        right: '16px',
        top: '16px',
        transform: 'none'
      };

  return (
    <div
      ref={containerRef}
      className={`fixed z-10 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden shadow-lg border-2 border-gray-600 ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={containerStyle}
      onMouseDown={handleMouseDown}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-1 rounded pointer-events-none">
        You
      </div>
      {/* Drag indicator */}
      <div className="absolute top-2 right-2 text-white/70 pointer-events-none">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
          <path d="M3.5 2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-1 0v-11a.5.5 0 0 1 .5-.5zm4 0a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-1 0v-11a.5.5 0 0 1 .5-.5zm4 0a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-1 0v-11a.5.5 0 0 1 .5-.5z"/>
        </svg>
      </div>
    </div>
  );
};

export default DraggableFloatingVideo;
