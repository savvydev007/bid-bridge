
import React from 'react';
import { cn } from '@/lib/utils';

interface AnimationProps {
  className?: string;
  variant?: 'watering' | 'handshake' | 'thinking' | 'celebrating';
  delay?: number;
}

const Animation: React.FC<AnimationProps> = ({ 
  className, 
  variant = 'watering',
  delay = 0
}) => {
  const renderAnimation = () => {
    switch (variant) {
      case 'watering':
        return (
          <svg 
            className={cn("w-40 h-40 text-bidbridgeBlue", className)} 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{ animationDelay: `${delay}ms` }}
          >
            {/* Head */}
            <circle cx="100" cy="40" r="15" stroke="currentColor" strokeWidth="2" />
            
            {/* Face */}
            <circle cx="95" cy="35" r="2" fill="currentColor" />
            <circle cx="105" cy="35" r="2" fill="currentColor" />
            <path d="M97 45 C100 48, 103 48, 103 45" stroke="currentColor" strokeWidth="1.5" />
            
            {/* Body */}
            <line x1="100" y1="55" x2="100" y2="110" stroke="currentColor" strokeWidth="2" />
            
            {/* Legs */}
            <line x1="100" y1="110" x2="85" y2="150" stroke="currentColor" strokeWidth="2" />
            <line x1="100" y1="110" x2="115" y2="150" stroke="currentColor" strokeWidth="2" />
            
            {/* Arm not watering */}
            <line x1="100" y1="70" x2="70" y2="65" stroke="currentColor" strokeWidth="2" />
            
            {/* Watering arm - animated */}
            <g className="animate-wave origin-[100px_70px]">
              <line x1="100" y1="70" x2="125" y2="65" stroke="currentColor" strokeWidth="2" />
              <line x1="125" y1="65" x2="135" y2="85" stroke="currentColor" strokeWidth="2" />
              <path d="M135 85 L140 80 L145 85 L140 90 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M142 85 C143 87, 145 89, 147 87" stroke="currentColor" strokeWidth="1" />
              <path d="M147 87 C148 85, 149 83, 150 85" stroke="currentColor" strokeWidth="1" />
              <path d="M150 85 C151 86, 152 87, 153 86" stroke="currentColor" strokeWidth="1" />
            </g>
            
            {/* Plant & Pot */}
            <rect x="160" y="110" width="20" height="25" stroke="currentColor" strokeWidth="1.5" />
            <rect x="155" y="110" width="30" height="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            
            {/* Plant stem */}
            <line x1="170" y1="110" x2="170" y2="80" stroke="currentColor" strokeWidth="1.5" />
            
            {/* Plant flower */}
            <circle cx="170" cy="75" r="10" stroke="currentColor" strokeWidth="1" />
            <circle cx="170" cy="65" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="170" cy="85" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="160" cy="75" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="180" cy="75" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="175" cy="80" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="165" cy="80" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="175" cy="70" r="3" stroke="currentColor" strokeWidth="1" />
            <circle cx="165" cy="70" r="3" stroke="currentColor" strokeWidth="1" />
          </svg>
        );
      
      case 'handshake':
        return (
          <svg 
            className={cn("w-40 h-40 text-bidbridgeBlue", className)} 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{ animationDelay: `${delay}ms` }}
          >
            {/* Person 1 */}
            <circle cx="70" cy="40" r="12" stroke="currentColor" strokeWidth="2" />
            <line x1="70" y1="52" x2="70" y2="100" stroke="currentColor" strokeWidth="2" />
            <line x1="70" y1="100" x2="55" y2="130" stroke="currentColor" strokeWidth="2" />
            <line x1="70" y1="100" x2="85" y2="130" stroke="currentColor" strokeWidth="2" />
            <line x1="70" y1="70" x2="45" y2="60" stroke="currentColor" strokeWidth="2" />
            
            {/* Person 1 Face */}
            <circle cx="66" cy="36" r="2" fill="currentColor" />
            <circle cx="74" cy="36" r="2" fill="currentColor" />
            <path d="M68 45 C70 47, 72 47, 74 45" stroke="currentColor" strokeWidth="1.5" />

            {/* Person 2 */}
            <circle cx="130" cy="40" r="12" stroke="currentColor" strokeWidth="2" />
            <line x1="130" y1="52" x2="130" y2="100" stroke="currentColor" strokeWidth="2" />
            <line x1="130" y1="100" x2="115" y2="130" stroke="currentColor" strokeWidth="2" />
            <line x1="130" y1="100" x2="145" y2="130" stroke="currentColor" strokeWidth="2" />
            <line x1="130" y1="70" x2="155" y2="60" stroke="currentColor" strokeWidth="2" />
            
            {/* Person 2 Face */}
            <circle cx="126" cy="36" r="2" fill="currentColor" />
            <circle cx="134" cy="36" r="2" fill="currentColor" />
            <path d="M126 45 C128 47, 132 47, 134 45" stroke="currentColor" strokeWidth="1.5" />

            {/* Handshake - animated */}
            <g className="animate-wave origin-[100px_70px]">
              <line x1="70" y1="70" x2="100" y2="80" stroke="currentColor" strokeWidth="2" />
              <line x1="130" y1="70" x2="100" y2="80" stroke="currentColor" strokeWidth="2" />
              <rect x="95" y="75" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
            </g>
          </svg>
        );

      case 'thinking':
        return (
          <svg 
            className={cn("w-40 h-40 text-bidbridgeBlue", className)} 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{ animationDelay: `${delay}ms` }}
          >
            {/* Head */}
            <circle cx="100" cy="40" r="15" stroke="currentColor" strokeWidth="2" />
            
            {/* Face */}
            <circle cx="95" cy="35" r="2" fill="currentColor" />
            <circle cx="105" cy="35" r="2" fill="currentColor" />
            <path d="M95 48 C98 46, 102 46, 105 48" stroke="currentColor" strokeWidth="1.5" />
            
            {/* Body */}
            <line x1="100" y1="55" x2="100" y2="110" stroke="currentColor" strokeWidth="2" />
            
            {/* Legs */}
            <line x1="100" y1="110" x2="85" y2="150" stroke="currentColor" strokeWidth="2" />
            <line x1="100" y1="110" x2="115" y2="150" stroke="currentColor" strokeWidth="2" />
            
            {/* Arms */}
            <line x1="100" y1="70" x2="70" y2="85" stroke="currentColor" strokeWidth="2" />
            
            {/* Thinking pose - animated */}
            <g className="animate-float">
              <line x1="100" y1="70" x2="125" y2="60" stroke="currentColor" strokeWidth="2" />
              <line x1="125" y1="60" x2="135" y2="40" stroke="currentColor" strokeWidth="2" />
              <circle cx="140" cy="30" r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M135 25 C138 20, 145 20, 145 25" stroke="currentColor" strokeWidth="1" />
              <path d="M140 35 L140 30" stroke="currentColor" strokeWidth="1" />
              <path d="M140 37 L140 38" stroke="currentColor" strokeWidth="1" />
            </g>
          </svg>
        );

      case 'celebrating':
        return (
          <svg 
            className={cn("w-40 h-40 text-bidbridgeBlue", className)} 
            viewBox="0 0 200 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{ animationDelay: `${delay}ms` }}
          >
            {/* Head */}
            <circle cx="100" cy="40" r="15" stroke="currentColor" strokeWidth="2" />
            
            {/* Face */}
            <circle cx="95" cy="35" r="2" fill="currentColor" />
            <circle cx="105" cy="35" r="2" fill="currentColor" />
            <path d="M95 45 C98 48, 102 48, 105 45" stroke="currentColor" strokeWidth="1.5" />
            
            {/* Body */}
            <line x1="100" y1="55" x2="100" y2="110" stroke="currentColor" strokeWidth="2" />
            
            {/* Legs */}
            <line x1="100" y1="110" x2="85" y2="150" stroke="currentColor" strokeWidth="2" />
            <line x1="100" y1="110" x2="115" y2="150" stroke="currentColor" strokeWidth="2" />
            
            {/* Celebrating arms - animated */}
            <g className="animate-wave">
              <line x1="100" y1="70" x2="70" y2="45" stroke="currentColor" strokeWidth="2" />
              <line x1="100" y1="70" x2="130" y2="45" stroke="currentColor" strokeWidth="2" />
            </g>
            
            {/* Trophy */}
            <g className="animate-float">
              <rect x="95" y="85" width="10" height="15" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M95 90 L90 90 C90 85, 92 80, 95 80" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M105 90 L110 90 C110 85, 108 80, 105 80" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M95 80 L105 80" stroke="currentColor" strokeWidth="1.5" />
            </g>
          </svg>
        );
        
      default:
        return <div>Fallback Animation</div>;
    }
  };

  return renderAnimation();
};

export default Animation;
