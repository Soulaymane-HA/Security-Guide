import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);

interface BlueprintBackgroundProps {
  animationsEnabled: boolean;
}

export const BlueprintBackground: React.FC<BlueprintBackgroundProps> = ({ animationsEnabled }) => {
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!animationsEnabled) return;
      gsap.to('.pcb-pulse-tr-1', {
        duration: 5.5,
        repeat: -1,
        ease: 'none',
        motionPath: { path: '#pcb-tr-1', align: '#pcb-tr-1', alignOrigin: [0.5, 0.5] },
      });
      gsap.to('.pcb-pulse-tr-2', {
        duration: 6.8,
        delay: 1.8,
        repeat: -1,
        ease: 'none',
        motionPath: { path: '#pcb-tr-2', align: '#pcb-tr-2', alignOrigin: [0.5, 0.5] },
      });
      gsap.to('.pcb-pulse-bl-1', {
        duration: 6.2,
        delay: 0.9,
        repeat: -1,
        ease: 'none',
        motionPath: { path: '#pcb-bl-1', align: '#pcb-bl-1', alignOrigin: [0.5, 0.5] },
      });
    },
    { scope: bgRef, dependencies: [animationsEnabled] },
  );

  return (
    <div ref={bgRef} className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0 blueprint-grid">
      {/* Subtle Blueprint Registration Crosshairs (+) */}
      <svg className="absolute inset-0 w-full h-full opacity-55" xmlns="http://www.w3.org/2000/svg">
        {[
          { x: '75%', y: '10%' },
          { x: '77%', y: '86%' },
          { x: '29%', y: '89%' },
          { x: '52%', y: '86%' },
          { x: '94%', y: '48%' },
        ].map((pos, idx) => (
          <g key={idx} transform={`translate(0, 0)`}>
            <text
              x={pos.x}
              y={pos.y}
              fill="#94A3B8"
              fontSize="13"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
            >
              +
            </text>
          </g>
        ))}
      </svg>

      {/* Top-Right PCB Circuit Traces + Subtle Shield Watermark (exact mockup motif) */}
      <svg
        viewBox="0 0 380 280"
        className="absolute top-0 right-0 w-[340px] h-[250px] opacity-85"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main circuit paths */}
        <path
          id="pcb-tr-1"
          d="M115 22H250L280 52V145L310 175H368"
          stroke="#CBD5E1"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          id="pcb-tr-2"
          d="M298 0V82L328 112V225L358 255"
          stroke="#CBD5E1"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M322 0V66L354 98V195" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M348 0V45L374 71V150" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M235 0V22" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M270 0V36L294 60" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M310 130H352L374 152" stroke="#CBD5E1" strokeWidth="1.4" />

        {/* PCB terminal pads */}
        <circle cx="115" cy="22" r="3.5" fill="#F3F7FB" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="294" cy="60" r="3" fill="#F3F7FB" stroke="#94A3B8" strokeWidth="1.4" />
        <circle cx="354" cy="195" r="3.2" fill="#F3F7FB" stroke="#94A3B8" strokeWidth="1.4" />
        <circle cx="358" cy="255" r="3.2" fill="#F3F7FB" stroke="#94A3B8" strokeWidth="1.4" />
        <circle cx="368" cy="175" r="3" fill="#F3F7FB" stroke="#94A3B8" strokeWidth="1.4" />

        {/* Subtle Shield Watermark (top-right matching mockup) */}
        <g transform="translate(200, 88)" opacity="0.65">
          <path
            d="M22 2L42 9V24C42 36 33.8 44.5 22 49C10.2 44.5 2 36 2 24V9L22 2Z"
            fill="rgba(226, 232, 240, 0.35)"
            stroke="#94A3B8"
            strokeWidth="1.6"
          />
          <path
            d="M22 7.5L36.5 12.8V24C36.5 33 30.6 39.4 22 43C13.4 39.4 7.5 33 7.5 24V12.8L22 7.5Z"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />
          <path d="M15.5 24.5L20 29L29 19.5" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Animated glowing data pulses along PCB traces */}
        {animationsEnabled && (
          <>
            <circle className="pcb-pulse-tr-1" r="3.2" fill="#0E8A86" opacity="0.7" />
            <circle className="pcb-pulse-tr-2" r="2.8" fill="#1E64B5" opacity="0.6" />
          </>
        )}
      </svg>

      {/* Bottom-Left PCB Circuit Traces + Bottom Micro-Ticks (exact mockup motif) */}
      <svg
        viewBox="0 0 340 240"
        className="absolute bottom-0 left-[50px] w-[300px] h-[210px] opacity-85"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          id="pcb-bl-1"
          d="M0 78H36L68 110V182L108 222H195"
          stroke="#CBD5E1"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M0 112H24L52 140V205L85 238" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M0 148H18L36 166V240" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M68 148H116L142 174V208" stroke="#CBD5E1" strokeWidth="1.4" />

        <circle cx="195" cy="222" r="3.4" fill="#F3F7FB" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="142" cy="208" r="3" fill="#F3F7FB" stroke="#94A3B8" strokeWidth="1.4" />
        <circle cx="36" cy="78" r="2.8" fill="#CBD5E1" />

        {/* 4 Tiny Vertical Tick Marks matching mockup bottom-left */}
        <g transform="translate(88, 224)" fill="#94A3B8" opacity="0.75">
          <rect x="0" y="0" width="3" height="10" rx="1" />
          <rect x="7" y="0" width="3" height="10" rx="1" />
          <rect x="14" y="0" width="3" height="10" rx="1" />
          <rect x="21" y="0" width="3" height="10" rx="1" />
        </g>

        {animationsEnabled && <circle className="pcb-pulse-bl-1" r="3" fill="#1E64B5" opacity="0.65" />}
      </svg>

      {/* Bottom-Right Subtle Micro-Ticks */}
      <div className="absolute bottom-2.5 right-10 flex items-center gap-1.5 opacity-45">
        <span className="w-[3px] h-2.5 rounded-sm bg-slate-400" />
        <span className="w-[3px] h-2.5 rounded-sm bg-slate-400" />
        <span className="w-[3px] h-2.5 rounded-sm bg-slate-400" />
        <span className="w-[3px] h-2.5 rounded-sm bg-slate-400" />
      </div>
    </div>
  );
};
