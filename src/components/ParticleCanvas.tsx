/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Particle, EffectType } from '../types';

interface ParticleCanvasProps {
  effect: EffectType;
  triggerId: number;
}

// Crisp Elegant Snowflake SVG
const SnowflakeIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <line x1="12" y1="2" x2="12" y2="22"></line>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <line x1="5" y1="5" x2="19" y2="19"></line>
    <line x1="5" y1="19" x2="19" y2="5"></line>
    {/* Elegant branch details for high premium visual look */}
    <path d="M12 5l2 2m-2-2L10 7" />
    <path d="M12 19l2-2m-2 2l-2-2" />
    <path d="M5 12l2 2m-2-2l2-2" />
    <path d="M19 12l-2 2m2-2l-2-2" />
  </svg>
);

// Formal, luxury balloon vector shape with knot and wavy string
const BalloonIcon = ({ className, color }: { className?: string; color: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 36 64" 
    style={{ color }}
  >
    <defs>
      {/* Dynamic 3D gradient matching balloon color */}
      <radialGradient id={`grad-${color.replace('#', '')}`} cx="35%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
        <stop offset="40%" stopColor={color} stopOpacity="0.9" />
        <stop offset="100%" stopColor={color} />
      </radialGradient>
    </defs>
    
    {/* Elegant balloon body */}
    <path 
      d="M18,2 C27.94,2 34,9.5 34,22 C34,31.5 28.5,38 18,41 C7.5,38 2,31.5 2,22 C2,9.5 8.06,2 18,2 Z" 
      fill={`url(#grad-${color.replace('#', '')})`}
    />
    
    {/* Balloon knot at base */}
    <path 
      d="M15,41 L21,41 L18,44 Z" 
      fill={color}
    />
    
    {/* Flowing, realistic balloon string */}
    <path 
      d="M18,44 Q14,49 18,54 T18,63" 
      stroke="currentColor" 
      strokeWidth="1.2" 
      strokeLinecap="round" 
      fill="none" 
      className="text-gray-400 opacity-60"
    />
  </svg>
);

// Muted, formal, and sophisticated luxury color palette for balloon highlights
const BALLOON_COLORS = [
  '#4f46e5', // Royal Indigo
  '#0d9488', // Deep Sage Teal
  '#be123c', // Venetian Burgundy
  '#d97706', // Antique Gold
  '#db2777', // Soft Cerise Rose
  '#0284c7', // Steel Blue
  '#7c3aed', // Slate Amethyst
];

export default function ParticleCanvas({ effect, triggerId }: ParticleCanvasProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!effect) {
      setParticles([]);
      return;
    }

    const particleCount = effect === 'snowflakes' ? 55 : 35;
    const items: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Horizontal positioning across the viewportwidth
      // Use standard layout boundaries
      const xPercentage = 5 + Math.random() * 90; 
      
      // Delay strictly within the 5 seconds interval
      const delay = Math.random() * 5; 
      
      // Speeds and scales
      const duration = effect === 'snowflakes' 
        ? 3.5 + Math.random() * 2 // 3.5 to 5.5s
        : 4.5 + Math.random() * 2; // 4.5 to 6.5s

      const scale = effect === 'snowflakes'
        ? 0.7 + Math.random() * 0.6 // Medium center size
        : 0.8 + Math.random() * 0.5;

      const opacity = effect === 'snowflakes'
        ? 0.4 + Math.random() * 0.5
        : 0.75 + Math.random() * 0.25;

      const swayDistance = effect === 'snowflakes'
        ? 20 + Math.random() * 40
        : 15 + Math.random() * 30;

      const rotationSpeed = effect === 'snowflakes'
        ? (Math.random() > 0.5 ? 1 : -1) * (15 + Math.random() * 45)
        : undefined;

      const color = effect === 'balloons'
        ? BALLOON_COLORS[i % BALLOON_COLORS.length]
        : undefined;

      items.push({
        id: `${effect}-${triggerId}-${i}`,
        xPercentage,
        delay,
        duration,
        scale,
        opacity,
        swayDistance,
        color,
        rotationSpeed
      });
    }

    setParticles(items);
  }, [effect, triggerId]);

  return (
    <div id="particle-canvas-container" className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      <AnimatePresence mode="popLayout">
        {particles.map((p) => {
          if (effect === 'snowflakes') {
            return (
              <motion.div
                key={p.id}
                initial={{ 
                  y: '-10vh', 
                  x: `${p.xPercentage}vw`, 
                  opacity: 0, 
                  scale: p.scale,
                  rotate: 0 
                }}
                animate={{
                  y: '110vh',
                  opacity: [0, p.opacity, p.opacity, 0],
                  x: [
                    `${p.xPercentage}vw`, 
                    `${p.xPercentage + (p.swayDistance / 10)}vw`, 
                    `${p.xPercentage - (p.swayDistance / 10)}vw`,
                    `${p.xPercentage + (p.swayDistance / 15)}vw`
                  ],
                  rotate: p.rotationSpeed ? p.rotationSpeed * p.duration : 0
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: 'linear',
                  times: [0, 0.15, 0.85, 1],
                }}
                className="absolute w-6 h-6 flex items-center justify-center text-blue-300"
              >
                <SnowflakeIcon className="w-full h-full text-slate-400/75 drop-shadow-sm" />
              </motion.div>
            );
          } else if (effect === 'balloons') {
            return (
              <motion.div
                key={p.id}
                initial={{ 
                  y: '110vh', 
                  x: `${p.xPercentage}vw`, 
                  opacity: 0, 
                  scale: p.scale,
                  rotate: 0
                }}
                animate={{
                  y: '-20vh',
                  opacity: [0, p.opacity, p.opacity, 0],
                  x: [
                    `${p.xPercentage}vw`, 
                    `${p.xPercentage + (p.swayDistance / 20)}vw`, 
                    `${p.xPercentage - (p.swayDistance / 20)}vw`,
                    `${p.xPercentage}vw`
                  ],
                  rotate: [-6, 6, -4, 4, 0]
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: 'easeOut',
                  times: [0, 0.1, 0.9, 1],
                  x: {
                    duration: p.duration,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease: 'easeInOut'
                  }
                }}
                className="absolute w-12 h-20 flex items-center justify-center"
              >
                <BalloonIcon 
                  color={p.color || '#4f46e5'} 
                  className="w-full h-full drop-shadow-md" 
                />
              </motion.div>
            );
          }
          return null;
        })}
      </AnimatePresence>
    </div>
  );
}
