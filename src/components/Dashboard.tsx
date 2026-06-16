/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Snowflake, Clock, Sparkles } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import { EffectType } from '../types';

export default function Dashboard() {
  const [activeEffect, setActiveEffect] = useState<EffectType>(null);
  const [triggerId, setTriggerId] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const triggerAnimation = (effectType: 'snowflakes' | 'balloons') => {
    // Clear any existing active countdown timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Set active effect and reset triggers
    setActiveEffect(effectType);
    setTriggerId((prev) => prev + 1);
    
    // Exact 5 seconds countdown
    const duration = 5.0;
    setTimeLeft(duration);

    const step = 0.1;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= step) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return parseFloat((prev - step).toFixed(1));
      });
    }, 100);
  };

  const isTimerRunning = timeLeft > 0;

  return (
    <main className="relative flex flex-col items-center justify-center w-full h-full min-h-screen px-4 md:px-8 bg-[#0a0a0a] text-[#d4d4d8] overflow-hidden selection:bg-neutral-800 selection:text-white">
      
      {/* Absolute Layer for elegant background radial grid pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none z-0" 
        style={{ 
          backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)', 
          backgroundSize: '30px 30px' 
        }} 
      />

      {/* Absolute Layer for the Snowflakes/Balloons Animation Canvas */}
      {/* If timer runs out, the particles continue their physical path off-screen beautifully */}
      <ParticleCanvas effect={activeEffect} triggerId={triggerId} />

      {/* Structured, centered formal presenter board with custom border-white/5 and backdrop-blur */}
      <div 
        id="central-presenter-card" 
        className="relative z-20 w-full max-w-xl p-8 md:p-12 border border-white/5 bg-gradient-to-b from-white/5 to-transparent rounded-2xl shadow-2xl backdrop-blur-sm flex flex-col items-center"
      >
        
        {/* Understated tech-badge instead of plain accent bar */}
        <div className="inline-block px-3 py-1 mb-6 border border-white/20 rounded-full text-[10px] tracking-[0.2em] uppercase font-semibold text-white/40">
          Simulation Terminal v4.0
        </div>

        {/* Header Elements with gorgeous serif heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-serif text-white tracking-tight mb-4">
            Atmospheric Controller
          </h1>
          <p className="text-white/40 font-light text-sm leading-relaxed px-4 md:px-12 mx-auto">
            Adjust the environmental parameters to observe physics-based particle interactions within the viewport.
          </p>
        </div>

        {/* Custom Premium HUD Display Indicator Box */}
        <div className="w-full p-4 mb-8 bg-white/[0.02] border border-white/5 rounded-lg flex flex-col items-center justify-center transition-all duration-300">
          {isTimerRunning ? (
            <div className="w-full flex flex-col items-center animate-fade-in">
              <div className="flex items-center gap-2 mb-2 text-white/80 font-medium text-xs uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5 text-neutral-400 animate-spin-reverse" />
                <span>
                  Simulating <span className="font-semibold text-white">{activeEffect}</span>
                </span>
              </div>
              
              {/* Modern Numeric Countdown */}
              <div className="text-2xl font-bold font-mono text-white mb-3">
                {timeLeft.toFixed(1)}s <span className="text-xs font-normal text-white/30">remaining</span>
              </div>

              {/* Minimal Progress Track */}
              <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-100 ease-linear rounded-full shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                  style={{ width: `${(timeLeft / 5) * 100}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center py-2 text-white/30">
              <Sparkles className="w-4 h-4 mb-2 text-white/20" />
              <span className="text-[10px] font-medium uppercase tracking-widest text-[#a1a1aa]">Simulation Sandbox Idle</span>
              <span className="text-xs text-white/40 mt-1">Select an atmosphere profile below to trigger particle physics</span>
            </div>
          )}
        </div>

        {/* Main Controls - Dual Premium Formal Buttons representing Elegant Dark style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          
          {/* Snowflakes Button */}
          <button
            id="btn-trigger-snowflakes"
            onClick={() => triggerAnimation('snowflakes')}
            className={`
              relative overflow-hidden group flex items-center justify-center gap-2 px-8 py-4 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer active:scale-95
              ${activeEffect === 'snowflakes' && isTimerRunning 
                ? 'bg-white text-black border-white' 
                : 'bg-transparent border border-white/20 text-white hover:bg-white/5 hover:text-white'
              }
            `}
          >
            {/* Custom hover halo layout from Design HTML */}
            <div className="absolute -inset-1 border border-white/10 scale-105 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm pointer-events-none" />
            
            <Snowflake className={`w-3.5 h-3.5 transition-transform group-hover:rotate-45 duration-700 ${activeEffect === 'snowflakes' && isTimerRunning ? 'text-black' : 'text-neutral-400'}`} />
            <span>Snowflakes</span>
          </button>

          {/* Balloons Button */}
          <button
            id="btn-trigger-balloons"
            onClick={() => triggerAnimation('balloons')}
            className={`
              relative overflow-hidden group flex items-center justify-center gap-2 px-8 py-4 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer active:scale-95
              ${activeEffect === 'balloons' && isTimerRunning 
                ? 'bg-white text-black border-white' 
                : 'bg-transparent border border-white/20 text-white hover:bg-white/5 hover:text-white'
              }
            `}
          >
            {/* Custom hover halo layout from Design HTML */}
            <div className="absolute -inset-1 border border-white/10 scale-105 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm pointer-events-none" />

            <div className="relative w-3.5 h-3.5 flex items-center justify-center">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                className={`w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 duration-300 ${activeEffect === 'balloons' && isTimerRunning ? 'text-black' : 'text-neutral-400'}`}
              >
                <path d="M12 2a5 5 0 0 0-5 5c0 3 5 7 5 7s5-4 5-7a5 5 0 0 0-5-5z" fill="currentColor" fillOpacity="0.15" />
                <path d="M12 14v4" />
              </svg>
            </div>
            <span>Balloons</span>
          </button>

        </div>

        {/* Elegant structural specifications stats block at the bottom */}
        <div className="mt-12 grid grid-cols-3 gap-8 border-t border-white/5 pt-10 w-full text-center">
          <div className="space-y-1">
            <div className="text-[10px] text-white/30 uppercase tracking-widest">Velocity</div>
            <div className="font-mono text-xs text-white/80">9.81 m/s²</div>
          </div>
          <div className="space-y-1">
            <div className="text-[10px] text-white/30 uppercase tracking-widest">Duration</div>
            <div className="font-mono text-xs text-white/80">5.00s</div>
          </div>
          <div className="space-y-1">
            <div className="text-[10px] text-white/30 uppercase tracking-widest">Density</div>
            <div className="font-mono text-xs text-white/80">Medium</div>
          </div>
        </div>

      </div>

    </main>
  );
}
