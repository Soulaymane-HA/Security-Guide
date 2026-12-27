import React, { useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { BespokeStageProps } from '../../../data/types';
import { OBJ_1_4 } from '../../../data/objectives/domain1/obj_1_4';

gsap.registerPlugin(useGSAP, MotionPathPlugin);

const byId = (id: string) => OBJ_1_4.concepts.find((c) => c.id === id) ?? OBJ_1_4.concepts[0];

/* ============================================================================
   CUSTOM DUOTONE STUDIO VECTOR ICONS (MATCHING 1.4-Cryptographic-Solutions.jpg)
   ============================================================================ */

const KeyHeaderIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" aria-hidden="true">
    <circle cx="8" cy="15.5" r="4.2" fill="white" fillOpacity="0.22" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="7.4" cy="16.1" r="1.2" fill="#FFFFFF" />
    <path
      d="M11.1 12.4L19.5 4M16.2 7.3L18.6 9.7M13.8 9.7L15.7 11.6"
      stroke="#FFFFFF"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TpmChipIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* IC Pins on all 4 edges */}
    <path
      d="M17 6V11M24 6V11M31 6V11M17 37V42M24 37V42M31 37V42M6 17H11M6 24H11M6 31H11M37 17H42M37 24H42M37 31H42"
      stroke="#475569"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Outer Silicon Package */}
    <rect x="11" y="11" width="26" height="26" rx="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2" />
    {/* Inner Secure Die */}
    <rect x="15.5" y="15.5" width="17" height="17" rx="2.5" fill="#4C5F8A" stroke="#1E293B" strokeWidth="1.7" />
    {/* Subtle Die Padlock / Trace */}
    <path
      d="M21.2 22.8V21.2C21.2 19.7 22.4 18.5 24 18.5C25.6 18.5 26.8 19.7 26.8 21.2V22.8"
      stroke="#E2E8F0"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <rect x="19.8" y="22.8" width="8.4" height="6.2" rx="1.4" fill="#E9D5FF" stroke="#1E293B" strokeWidth="1.3" />
    <circle cx="24" cy="25.8" r="1" fill="#4C1D95" />
  </svg>
);

const HsmServerIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Top Slanted Chassis Bevel */}
    <path
      d="M11 10.5H37L41 16H7L11 10.5Z"
      fill="#CBD5E1"
      stroke="#1E293B"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Rack Unit 1 */}
    <rect x="7" y="16" width="34" height="10" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.9" />
    <circle cx="12.5" cy="21" r="1.5" fill="#22C55E" stroke="#1E293B" strokeWidth="0.8" />
    <circle cx="17.5" cy="21" r="1.5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="0.8" />
    <path d="M24 19.5H36M24 22.5H36" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" />
    {/* Rack Unit 2 */}
    <rect x="7" y="26" width="34" height="10.5" rx="2" fill="#64748B" stroke="#1E293B" strokeWidth="1.9" />
    <circle cx="12.5" cy="31.2" r="1.5" fill="#C084FC" stroke="#1E293B" strokeWidth="0.8" />
    <circle cx="17.5" cy="31.2" r="1.5" fill="#E2E8F0" stroke="#1E293B" strokeWidth="0.8" />
    <rect x="24" y="29.3" width="12" height="3.8" rx="1" fill="#CBD5E1" stroke="#1E293B" strokeWidth="1.2" />
    {/* Feet */}
    <path d="M11 36.5V39M37 36.5V39" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const PostQuantumShieldIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M24 5.5L39 11V23.5C39 32.8 32.6 39.4 24 42.5C15.4 39.4 9 32.8 9 23.5V11L24 5.5Z"
      fill="#EDE9FE"
      stroke="#4C1D95"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M24 9L35.5 13.3V23.2C35.5 30.6 30.6 35.9 24 38.6C17.4 35.9 12.5 30.6 12.5 23.2V13.3L24 9Z"
      fill="#DDD6FE"
      fillOpacity="0.65"
    />
    <g className="d14-quantum-orbit" style={{ transformOrigin: '24px 23.5px' }}>
      <ellipse cx="24" cy="23.5" rx="10" ry="4.2" stroke="#5B21B6" strokeWidth="1.5" />
      <ellipse cx="24" cy="23.5" rx="10" ry="4.2" transform="rotate(60 24 23.5)" stroke="#6D28D9" strokeWidth="1.5" />
      <ellipse cx="24" cy="23.5" rx="10" ry="4.2" transform="rotate(-60 24 23.5)" stroke="#7C3AED" strokeWidth="1.5" />
    </g>
    <circle cx="24" cy="23.5" r="2.6" fill="#4C1D95" />
  </svg>
);

const HomomorphicStegoEyeIcon: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
    {/* Corner Scan Brackets */}
    <path
      d="M12 10H8V14M36 10H40V14M12 38H8V34M36 38H40V34"
      stroke="#5B21B6"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle Binary Data Dots */}
    <path d="M16 12.5H20M28 12.5H32M16 35.5H21M27 35.5H32" stroke="#8B5CF6" strokeWidth="1.6" strokeLinecap="round" />
    {/* Eye Almond */}
    <path
      d="M8.5 24C12.2 17.5 17.8 14.8 24 14.8C30.2 14.8 35.8 17.5 39.5 24C35.8 30.5 30.2 33.2 24 33.2C17.8 33.2 12.2 30.5 8.5 24Z"
      fill="#FFFFFF"
      stroke="#1E293B"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {/* Iris & Pupil */}
    <circle cx="24" cy="24" r="6" fill="#C4B5FD" stroke="#4C1D95" strokeWidth="1.8" />
    <circle cx="24" cy="24" r="2.7" fill="#3B0764" />
    <circle cx="25.8" cy="22.2" r="1.1" fill="#FFFFFF" />
  </svg>
);

const BlockchainLedgerIcon: React.FC = () => (
  <svg viewBox="0 0 36 28" className="w-8 h-6 shrink-0" fill="none" aria-hidden="true">
    <rect x="2" y="8" width="9" height="12" rx="2" fill="#DDD6FE" stroke="#5B21B6" strokeWidth="1.8" />
    <rect x="13.5" y="4" width="9" height="12" rx="2" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="1.8" />
    <rect x="25" y="10" width="9" height="12" rx="2" fill="#A78BFA" stroke="#4C1D95" strokeWidth="1.8" />
    <path d="M11 13L13.5 11.5M22.5 11.5L25 14" stroke="#4C1D95" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const Objective14VectorStage: React.FC<BespokeStageProps> = ({
  onSelectConcept,
  animationsEnabled,
  showExamTraps,
  masteredIds,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!animationsEnabled || !stageRef.current) return;
      const root = stageRef.current;

      // Safe MotionPath helper: guarantees path exists, is visible, has non-empty `d`,
      // and seats the circle onto the path synchronously before revealing opacity (zero (0,0) flash)
      const runMotionPath = (
        targetSel: string,
        pathSel: string,
        vars: gsap.TweenVars,
        initialProgress = 0.02
      ) => {
        const targetEl = root.querySelector(targetSel);
        const pathEl = root.querySelector(pathSel);
        if (!targetEl || !(pathEl instanceof SVGPathElement)) return;
        const d = pathEl.getAttribute('d');
        if (!d || d.trim().length < 4) return;
        const rect = pathEl.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;

        const tween = gsap.to(targetEl, {
          ...vars,
          motionPath: {
            path: pathEl,
            align: pathEl,
            alignOrigin: [0.5, 0.5],
          },
        });
        tween.progress(initialProgress);
        gsap.set(targetEl, { opacity: 1 });
      };

      // 1. Symmetric & Asymmetric data encryption flows
      runMotionPath(
        '.d14-sym-packet',
        '#d14-sym-path',
        {
          duration: 2.2,
          repeat: -1,
          ease: 'power1.inOut',
        },
        0.04
      );
      runMotionPath(
        '.d14-asym-packet',
        '#d14-asym-path',
        {
          duration: 2.9,
          repeat: -1,
          ease: 'power1.inOut',
        },
        0.18
      );

      // Hybrid TLS & PFS converging pulses
      runMotionPath(
        '.d14-hybrid-left-dot',
        '#d14-hybrid-left-path',
        {
          duration: 2.1,
          repeat: -1,
          ease: 'power1.inOut',
        },
        0.08
      );
      runMotionPath(
        '.d14-hybrid-right-dot',
        '#d14-hybrid-right-path',
        {
          duration: 2.1,
          repeat: -1,
          ease: 'power1.inOut',
        },
        0.22
      );

      // 2. Hashing pipeline: Input -> Hash Grinder -> 64-char Hex Output
      runMotionPath(
        '.d14-hash-in-packet',
        '#d14-hash-in-path',
        {
          duration: 1.5,
          repeat: -1,
          ease: 'none',
        },
        0.05
      );
      runMotionPath(
        '.d14-hash-out-packet',
        '#d14-hash-out-path',
        {
          duration: 1.5,
          repeat: -1,
          ease: 'none',
        },
        0.42
      );

      // Subtle salt sprinkle cascade
      const saltGrains = root.querySelectorAll('.d14-salt-grain');
      if (saltGrains.length > 0) {
        gsap.fromTo(
          saltGrains,
          { y: -3, opacity: 0.25 },
          {
            y: 5,
            opacity: 1,
            duration: 1.1,
            stagger: 0.18,
            repeat: -1,
            ease: 'power1.in',
          }
        );
      }

      // Gentle mechanical hum on the Hash Grinder sprite
      const grinderBody = root.querySelector('.d14-grinder-body');
      if (grinderBody) {
        gsap.to(grinderBody, {
          y: -2,
          duration: 0.95,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Subtle barcode shimmer on Fixed-Length Hash Output
      const hashBars = root.querySelectorAll('.d14-hash-bar');
      if (hashBars.length > 0) {
        gsap.to(hashBars, {
          opacity: 0.38,
          duration: 0.75,
          stagger: { each: 0.06, repeat: -1, yoyo: true },
          ease: 'sine.inOut',
        });
      }

      // 3. PKI Trust Tree verification cascades (Root -> Intermediate -> Leaf + OCSP real-time check)
      runMotionPath(
        '.d14-pki-chain-dot',
        '#d14-pki-chain-path',
        {
          duration: 2.6,
          repeat: -1,
          ease: 'power1.inOut',
        },
        0.05
      );
      runMotionPath(
        '.d14-pki-ocsp-dot',
        '#d14-pki-ocsp-path',
        {
          duration: 2.2,
          repeat: -1,
          ease: 'power1.inOut',
        },
        0.3
      );

      // Subtle quantum orbit rotation inside Post-Quantum shield
      const quantumOrbit = root.querySelector('.d14-quantum-orbit');
      if (quantumOrbit) {
        gsap.to(quantumOrbit, {
          rotate: 360,
          duration: 14,
          repeat: -1,
          ease: 'none',
          transformOrigin: '24px 23.5px',
        });
      }
    },
    { scope: stageRef, dependencies: [animationsEnabled], revertOnUpdate: true }
  );

  const renderBadges = (
    conceptId: string,
    forceTrap = false,
    trapTitle = 'High-yield SY0-701 Exam Trap',
    posClass = '-top-2 right-1'
  ) => {
    const concept = byId(conceptId);
    const mastered = masteredIds.includes(conceptId);
    const showTrap = showExamTraps && (Boolean(concept.isExamTrap) || forceTrap);
    if (!mastered && !showTrap) return null;
    return (
      <div className={`absolute ${posClass} flex items-center gap-1 z-30 pointer-events-none`}>
        {mastered && (
          <span
            className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm ring-2 ring-white"
            title="Quiz mastered"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        )}
        {showTrap && (
          <span
            className="px-1.5 h-5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold flex items-center gap-0.5 shadow-sm ring-2 ring-white"
            title={trapTitle}
          >
            <AlertTriangle className="w-2.5 h-2.5" />
            <span>TRAP</span>
          </span>
        )}
      </div>
    );
  };

  return (
    <div ref={stageRef} className="relative w-full max-w-[1360px] mx-auto px-3 sm:px-5 pt-1 pb-8 space-y-3.5">
      {/* ====================================================================
          TOP ROW: SYMMETRIC VS. ASYMMETRIC (BLUE) + HASHING PIPELINE (TEAL)
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* ------------------------------------------------------------------
            TOP-LEFT BLUE PANEL: SYMMETRIC VS. ASYMMETRIC ENCRYPTION
           ------------------------------------------------------------------ */}
        <section className="rounded-[15px] border-2 border-[#1E64B5] bg-gradient-to-b from-[#FFFFFF] to-[#F4F9FF] shadow-[0_6px_22px_rgba(30,100,181,0.10)] flex flex-col overflow-hidden">
          {/* Signature 1.4 Tabbed Top Header Bar */}
          <div className="relative bg-gradient-to-r from-[#1B57B0] via-[#1E64B5] to-[#2563EB] h-[10px] w-full shrink-0" />
          <div className="flex justify-center -mt-[1px] px-3 shrink-0">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1B57B0] via-[#1E64B5] to-[#2563EB] text-white px-5 py-1.5 rounded-b-[11px] shadow-[0_3px_10px_rgba(30,100,181,0.22)]">
              <KeyHeaderIcon />
              <h2 className="text-[13px] sm:text-[13.5px] font-extrabold tracking-[0.04em] uppercase">
                SYMMETRIC VS. ASYMMETRIC ENCRYPTION
              </h2>
            </div>
          </div>

          <div className="px-4 pt-3 pb-3.5 flex-1 flex flex-col justify-between gap-2">
            {/* Dual Flow Grid with Crisp Vertical Divider (matching 1.4 JPG) */}
            <div className="grid grid-cols-1 sm:grid-cols-[44%_1fr] divide-y sm:divide-y-0 sm:divide-x divide-slate-200/90 items-stretch">
              {/* LEFT: Symmetric (AES) */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('d1-4-data-encryption-scopes'), 0)}
                className="group relative pr-0 sm:pr-3.5 pb-2.5 sm:pb-0 rounded-[10px] hover:bg-[#EFF6FF]/70 px-2 py-1.5 flex flex-col items-center justify-between text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                title="Inspect Data Encryption Scopes (AES, BitLocker/FDE, EFS, TDE vs. Column)"
              >
                {renderBadges('d1-4-data-encryption-scopes')}
                <div className="text-[13.5px] font-extrabold text-[#0F172A] group-hover:text-[#1E64B5] tracking-[-0.01em]">
                  Symmetric (AES)
                </div>

                <svg viewBox="0 0 256 108" className="w-full h-[94px] my-1 overflow-visible" fill="none">
                  <defs>
                    <marker
                      id="d14-arrow-blue"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="5.2"
                      markerHeight="5.2"
                      orient="auto"
                    >
                      <path d="M0 1.2L8.5 5L0 8.8Z" fill="#4B6B94" />
                    </marker>
                    <linearGradient id="d14-gold-grad" x1="106" y1="36" x2="148" y2="69" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FDE047" />
                      <stop offset="55%" stopColor="#FBBF24" />
                      <stop offset="100%" stopColor="#F59E0B" />
                    </linearGradient>
                    <filter id="d14-glow-blue" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="2.2" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Continuous invisible motion path for packet */}
                  <path id="d14-sym-path" d="M 60 46 L 194 46" stroke="none" fill="none" />

                  {/* Visible directional arrows */}
                  <path
                    d="M 60 46 L 97 46"
                    stroke="#4B6B94"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    markerEnd="url(#d14-arrow-blue)"
                  />
                  <path
                    d="M 157 46 L 194 46"
                    stroke="#4B6B94"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    markerEnd="url(#d14-arrow-blue)"
                  />

                  {/* Animated packet rides behind docs/lock so it travels cleanly along arrows */}
                  {animationsEnabled && (
                    <circle
                      className="d14-sym-packet"
                      r="4"
                      opacity={0}
                      fill="#3B82F6"
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                      filter="url(#d14-glow-blue)"
                    />
                  )}

                  {/* Left Folded Plaintext Document */}
                  <path
                    d="M10 16H46L57 27V75C57 76.7 55.7 78 54 78H10C8.3 78 7 76.7 7 75V19C7 17.3 8.3 16 10 16Z"
                    fill="#F8FAFC"
                    stroke="#334155"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path d="M46 16V27H57" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
                  <text x="32" y="45" textAnchor="middle" fill="#1E293B" fontSize="9.2" fontWeight="800">
                    Plaintext
                  </text>
                  <text x="32" y="57" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">
                    Data
                  </text>

                  {/* Center Gold Padlock + Overlapping Shared Key */}
                  <path
                    d="M114 37V26.5C114 19.6 119.6 14 126.5 14C133.4 14 139 19.6 139 26.5V37"
                    stroke="#475569"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M114 37V26.5C114 19.6 119.6 14 126.5 14C133.4 14 139 19.6 139 26.5V37"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <rect
                    x="105"
                    y="36"
                    width="43"
                    height="33"
                    rx="5"
                    fill="url(#d14-gold-grad)"
                    stroke="#1E293B"
                    strokeWidth="1.8"
                  />
                  {/* Keyhole */}
                  <circle cx="123" cy="50" r="3" fill="#475569" />
                  <path d="M123 52.5L121.3 59H124.7L123 52.5Z" fill="#475569" />

                  {/* Overlapping Golden Key */}
                  <g transform="translate(139, 51) rotate(-28)">
                    <circle cx="0" cy="0" r="7.5" fill="#FDE047" stroke="#1E293B" strokeWidth="1.6" />
                    <circle cx="-1.5" cy="0" r="2.2" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.1" />
                    <path
                      d="M7.2 -2H20.5V2.2H17.5V5H14.5V2.2H11.8V4.6H9.2V2.2H7.2Z"
                      fill="#FACC15"
                      stroke="#1E293B"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Right Folded Ciphertext Document */}
                  <path
                    d="M202 16H238L249 27V75C249 76.7 247.7 78 246 78H202C200.3 78 199 76.7 199 75V19C199 17.3 200.3 16 202 16Z"
                    fill="#F1F5F9"
                    stroke="#334155"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path d="M238 16V27H249" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
                  {/* Crisp scrambled cipher wave rows */}
                  {[29, 36, 43, 50, 57, 64, 70].map((y) => (
                    <path
                      key={y}
                      d={`M205 ${y}q2.5-2 5 0t5 0t5 0t5 0t5 0t5 0t5 0`}
                      stroke="#64748B"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                  ))}

                  {/* Label under lock */}
                  <text x="128" y="89" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800">
                    1 Shared Key
                  </text>
                  <text x="128" y="102" textAnchor="middle" fill="#1E64B5" fontSize="8.2" fontWeight="700">
                    Same Key Encrypts &amp; Decrypts
                  </text>
                </svg>

                <div className="text-[11.5px] font-semibold text-[#334155]">Fast, bulk data encryption</div>
              </motion.button>

              {/* RIGHT: Asymmetric (RSA / ECC) */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('d1-4-data-encryption-scopes'), 3)}
                className="group relative pl-0 sm:pl-3.5 pt-2.5 sm:pt-0 rounded-[10px] hover:bg-[#EFF6FF]/70 px-2 py-1.5 flex flex-col items-center justify-between text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                title="Inspect Asymmetric Key Pairs, Key Lengths & Digital Signatures (Reversed Key Flow)"
              >
                {renderBadges(
                  'd1-4-key-exchange-hardware',
                  true,
                  'Exam Trap: Confidentiality encrypts with Receiver PUBLIC key; Digital Signatures sign with Sender PRIVATE key'
                )}
                <div className="text-[13.5px] font-extrabold text-[#0F172A] group-hover:text-[#1E64B5] tracking-[-0.01em]">
                  Asymmetric (RSA / ECC)
                </div>

                <svg viewBox="0 0 314 108" className="w-full h-[94px] my-1 overflow-visible" fill="none">
                  <defs>
                    <marker
                      id="d14-arrow-blue-asym"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="5.2"
                      markerHeight="5.2"
                      orient="auto"
                    >
                      <path d="M0 1.2L8.5 5L0 8.8Z" fill="#4B6B94" />
                    </marker>
                    <linearGradient id="d14-green-grad" x1="72" y1="36" x2="104" y2="66" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#86EFAC" />
                      <stop offset="100%" stopColor="#22C55E" />
                    </linearGradient>
                    <linearGradient id="d14-orange-grad" x1="204" y1="36" x2="236" y2="66" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FDBA74" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                    <filter id="d14-glow-blue-asym" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="2.2" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Continuous invisible motion path */}
                  <path id="d14-asym-path" d="M 48 47 L 260 47" stroke="none" fill="none" />

                  {/* 4 Directional Arrows */}
                  <path d="M 48 47 L 67 47" stroke="#4B6B94" strokeWidth="1.9" markerEnd="url(#d14-arrow-blue-asym)" />
                  <path d="M 109 47 L 128 47" stroke="#4B6B94" strokeWidth="1.9" markerEnd="url(#d14-arrow-blue-asym)" />
                  <path d="M 180 47 L 199 47" stroke="#4B6B94" strokeWidth="1.9" markerEnd="url(#d14-arrow-blue-asym)" />
                  <path d="M 241 47 L 260 47" stroke="#4B6B94" strokeWidth="1.9" markerEnd="url(#d14-arrow-blue-asym)" />

                  {/* Animated packet rides behind docs/locks so it never occludes Ciphertext/Plaintext labels */}
                  {animationsEnabled && (
                    <circle
                      className="d14-asym-packet"
                      r="3.8"
                      opacity={0}
                      fill="#60A5FA"
                      stroke="#FFFFFF"
                      strokeWidth="1.3"
                      filter="url(#d14-glow-blue-asym)"
                    />
                  )}

                  {/* Doc 1: Plaintext */}
                  <path
                    d="M6 19H36L46 29V73C46 74.5 44.8 75.5 43.3 75.5H6C4.5 75.5 3.5 74.5 3.5 73V21.5C3.5 20 4.5 19 6 19Z"
                    fill="#F8FAFC"
                    stroke="#334155"
                    strokeWidth="1.6"
                  />
                  <path d="M36 19V29H46" fill="#E2E8F0" stroke="#334155" strokeWidth="1.4" />
                  <text x="24.5" y="50" textAnchor="middle" fill="#1E293B" fontSize="8.3" fontWeight="800">
                    Plaintext
                  </text>

                  {/* Lock 1: Green Public Key */}
                  <path
                    d="M79 38V30C79 24.8 83.2 20.5 88.5 20.5C93.8 20.5 98 24.8 98 30V38"
                    stroke="#475569"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M79 38V30C79 24.8 83.2 20.5 88.5 20.5C93.8 20.5 98 24.8 98 30V38"
                    stroke="#CBD5E1"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <rect
                    x="72"
                    y="37"
                    width="33"
                    height="27"
                    rx="4"
                    fill="url(#d14-green-grad)"
                    stroke="#1E293B"
                    strokeWidth="1.6"
                  />
                  <circle cx="86" cy="48.5" r="2.3" fill="#14532D" />
                  <path d="M86 50.5L84.7 55.5H87.3L86 50.5Z" fill="#14532D" />
                  {/* Small Green Key */}
                  <g transform="translate(99, 55) rotate(-32)">
                    <circle cx="0" cy="0" r="5.2" fill="#4ADE80" stroke="#1E293B" strokeWidth="1.4" />
                    <path d="M5 -1.4H14V1.5H11.5V3.5H9.2V1.5H5Z" fill="#22C55E" stroke="#1E293B" strokeWidth="1.2" />
                  </g>
                  <text x="88.5" y="89" textAnchor="middle" fill="#0F172A" fontSize="9.6" fontWeight="800">
                    Public Key
                  </text>

                  {/* Doc 2: Ciphertext */}
                  <path
                    d="M134 19H167L177 29V73C177 74.5 175.8 75.5 174.3 75.5H134C132.5 75.5 131.5 74.5 131.5 73V21.5C131.5 20 132.5 19 134 19Z"
                    fill="#EFF6FF"
                    stroke="#334155"
                    strokeWidth="1.6"
                  />
                  <path d="M167 19V29H177" fill="#CBD5E1" stroke="#334155" strokeWidth="1.4" />
                  {[31, 38, 60, 67].map((y) => (
                    <path
                      key={y}
                      d={`M136 ${y}h35`}
                      stroke="#94A3B8"
                      strokeWidth="1.1"
                      strokeDasharray="3 2"
                      strokeLinecap="round"
                    />
                  ))}
                  <text x="154" y="51" textAnchor="middle" fill="#0F172A" fontSize="8.3" fontWeight="800">
                    Ciphertext
                  </text>

                  {/* Lock 2: Orange Private Key */}
                  <path
                    d="M211 38V30C211 24.8 215.2 20.5 220.5 20.5C225.8 20.5 230 24.8 230 30V38"
                    stroke="#475569"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M211 38V30C211 24.8 215.2 20.5 220.5 20.5C225.8 20.5 230 24.8 230 30V38"
                    stroke="#CBD5E1"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <rect
                    x="204"
                    y="37"
                    width="33"
                    height="27"
                    rx="4"
                    fill="url(#d14-orange-grad)"
                    stroke="#1E293B"
                    strokeWidth="1.6"
                  />
                  <circle cx="218" cy="48.5" r="2.3" fill="#7C2D12" />
                  <path d="M218 50.5L216.7 55.5H219.3L218 50.5Z" fill="#7C2D12" />
                  {/* Small Crimson Key */}
                  <g transform="translate(231, 55) rotate(-32)">
                    <circle cx="0" cy="0" r="5.2" fill="#EF4444" stroke="#1E293B" strokeWidth="1.4" />
                    <path d="M5 -1.4H14V1.5H11.5V3.5H9.2V1.5H5Z" fill="#DC2626" stroke="#1E293B" strokeWidth="1.2" />
                  </g>
                  <text x="220.5" y="89" textAnchor="middle" fill="#0F172A" fontSize="9.6" fontWeight="800">
                    Private Key
                  </text>

                  {/* Doc 3: Decrypted Plaintext */}
                  <path
                    d="M266 19H297L307 29V73C307 74.5 305.8 75.5 304.3 75.5H266C264.5 75.5 263.5 74.5 263.5 73V21.5C263.5 20 264.5 19 266 19Z"
                    fill="#F8FAFC"
                    stroke="#334155"
                    strokeWidth="1.6"
                  />
                  <path d="M297 19V29H307" fill="#E2E8F0" stroke="#334155" strokeWidth="1.4" />
                  <text x="285" y="50" textAnchor="middle" fill="#1E293B" fontSize="8.3" fontWeight="800">
                    Plaintext
                  </text>
                </svg>

                <div className="text-[11.5px] font-semibold text-[#334155]">Key exchange &amp; digital signatures</div>
              </motion.button>
            </div>

            {/* Bottom Converging L-Arrows + Centered "Hybrid TLS & PFS" Pill (1:1 with JPG) */}
            <div className="flex items-center justify-center gap-0 pt-0.5">
              <svg viewBox="0 0 116 32" className="hidden sm:block w-[112px] h-[30px] overflow-visible shrink-0" fill="none">
                <defs>
                  <marker
                    id="d14-arrow-hybrid-l"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="5.2"
                    markerHeight="5.2"
                    orient="auto"
                  >
                    <path d="M0 1.2L8.5 5L0 8.8Z" fill="#6482A6" />
                  </marker>
                </defs>
                <path
                  id="d14-hybrid-left-path"
                  d="M 24 2 L 24 18 Q 24 24 30 24 L 108 24"
                  stroke="#6482A6"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  markerEnd="url(#d14-arrow-hybrid-l)"
                />
                {animationsEnabled && (
                  <circle className="d14-hybrid-left-dot" r="3" opacity={0} fill="#2563EB" stroke="#FFFFFF" strokeWidth="1" />
                )}
              </svg>

              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConcept(byId('d1-4-key-exchange-hardware'), 0)}
                className="px-5 py-1.5 rounded-[10px] bg-[#E8F0FB] hover:bg-[#DBEAFE] border-[1.7px] border-[#6488B8] hover:border-[#1E64B5] text-[12.5px] font-extrabold text-[#11243E] shadow-[0_2px_6px_rgba(30,100,181,0.10)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                title="Inspect Hybrid TLS Handshake, Ephemeral ECDHE & Perfect Forward Secrecy (PFS)"
              >
                Hybrid TLS &amp; PFS
              </motion.button>

              <svg viewBox="0 0 116 32" className="hidden sm:block w-[112px] h-[30px] overflow-visible shrink-0" fill="none">
                <defs>
                  <marker
                    id="d14-arrow-hybrid-r"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="5.2"
                    markerHeight="5.2"
                    orient="auto"
                  >
                    <path d="M0 1.2L8.5 5L0 8.8Z" fill="#6482A6" />
                  </marker>
                </defs>
                <path
                  id="d14-hybrid-right-path"
                  d="M 92 2 L 92 18 Q 92 24 86 24 L 8 24"
                  stroke="#6482A6"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  markerEnd="url(#d14-arrow-hybrid-r)"
                />
                {animationsEnabled && (
                  <circle className="d14-hybrid-right-dot" r="3" opacity={0} fill="#2563EB" stroke="#FFFFFF" strokeWidth="1" />
                )}
              </svg>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            TOP-RIGHT TEAL PANEL: HASHING & INTEGRITY PIPELINE
           ------------------------------------------------------------------ */}
        <section className="rounded-[15px] border-2 border-[#0E8A86] bg-gradient-to-b from-[#FFFFFF] to-[#F0FAF9] shadow-[0_6px_22px_rgba(14,138,134,0.10)] flex flex-col overflow-hidden">
          {/* Signature 1.4 Tabbed Top Header Bar */}
          <div className="relative bg-gradient-to-r from-[#0C7D79] via-[#0E8A86] to-[#119994] h-[10px] w-full shrink-0" />
          <div className="flex justify-center -mt-[1px] px-3 shrink-0">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0C7D79] via-[#0E8A86] to-[#119994] text-white px-5 py-1.5 rounded-b-[11px] shadow-[0_3px_10px_rgba(14,138,134,0.22)]">
              <span className="text-[16px] font-black leading-none" aria-hidden="true">
                #
              </span>
              <h2 className="text-[13px] sm:text-[13.5px] font-extrabold tracking-[0.04em] uppercase">
                HASHING &amp; INTEGRITY PIPELINE
              </h2>
            </div>
          </div>

          <div className="relative px-4 pt-3 pb-3.5 flex-1 flex flex-col justify-center">
            {renderBadges(
              'd1-4-hashing-signatures',
              true,
              'Audit Fix: SHA-256 outputs 64 HEX characters (0–9, a–f); unique per-user Salts protect PASSWORDS against Rainbow Tables',
              'top-1.5 right-2.5'
            )}

            <div className="grid grid-cols-1 sm:grid-cols-[0.95fr_34px_1.15fr_34px_1.32fr] items-center gap-1.5">
              {/* STEP 1: Document + Salt */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConcept(byId('d1-4-hashing-signatures'), 1)}
                className="group rounded-[10px] hover:bg-[#E6F7F5]/75 p-1.5 flex flex-col items-center text-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A86]"
                title="Inspect Document Integrity Hashing vs. Salted Password Hashing (Rainbow Table Defense)"
              >
                <svg viewBox="0 0 116 86" className="w-[108px] h-[80px] overflow-visible" fill="none">
                  {/* Back Stacked Document */}
                  <rect x="6" y="14" width="34" height="48" rx="3" fill="#E2E8F0" stroke="#334155" strokeWidth="1.6" />
                  {/* Front Folded Document */}
                  <path
                    d="M15 8H40L50 18V64C50 65.5 48.8 66.5 47.3 66.5H15C13.5 66.5 12.5 65.5 12.5 64V10.5C12.5 9 13.5 8 15 8Z"
                    fill="#FFFFFF"
                    stroke="#1E293B"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path d="M40 8V18H50" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.4" strokeLinejoin="round" />
                  <path
                    d="M19 25H43M19 33H43M19 41H43M19 49H37M19 56H32"
                    stroke="#64748B"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Plus Symbol */}
                  <text x="61" y="45" textAnchor="middle" fill="#1E293B" fontSize="17" fontWeight="900">
                    +
                  </text>

                  {/* Tilted Glass Salt Shaker */}
                  <g transform="translate(91, 31) rotate(36)">
                    <rect x="-8" y="-12" width="16" height="22" rx="3.5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.6" />
                    <path d="M-6 2H6V8H-6Z" fill="#CCFBF1" />
                    <rect x="-7" y="-17.5" width="14" height="6" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.5" />
                    <path d="M-3 -14.5H3" stroke="#1E293B" strokeWidth="1.2" strokeLinecap="round" />
                  </g>

                  {/* Animated Falling Salt Crystals */}
                  <circle className="d14-salt-grain" cx="76" cy="49" r="1.4" fill="#0E8A86" />
                  <circle className="d14-salt-grain" cx="81" cy="53" r="1.5" fill="#14B8A6" />
                  <circle className="d14-salt-grain" cx="72" cy="54" r="1.3" fill="#475569" />
                  <circle className="d14-salt-grain" cx="77" cy="57" r="1.4" fill="#0E8A86" />

                  <text x="31" y="81" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800">
                    Document
                  </text>
                  <text x="86" y="72" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">
                    + Salt
                  </text>
                </svg>
                <span className="text-[9.5px] font-bold text-[#0E8A86] -mt-0.5">
                  Salt protects passwords
                </span>
              </motion.button>

              {/* ARROW IN (Blue -> Teal Gradient Block Arrow + GSAP Packet) */}
              <svg viewBox="0 0 38 28" className="hidden sm:block w-full h-7 overflow-visible pointer-events-none" fill="none">
                <defs>
                  <linearGradient id="d14-arrow-in-grad" x1="2" y1="14" x2="34" y2="14" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#1E64B5" />
                  </linearGradient>
                  <filter id="d14-glow-teal" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.2" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M2 10H22V5L35 14L22 23V18H2V10Z"
                  fill="url(#d14-arrow-in-grad)"
                  stroke="#1E3A8A"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path id="d14-hash-in-path" d="M 2 14 L 32 14" stroke="none" fill="none" />
                {animationsEnabled && (
                  <circle
                    className="d14-hash-in-packet"
                    r="3.8"
                    opacity={0}
                    fill="#93C5FD"
                    stroke="#FFFFFF"
                    strokeWidth="1.3"
                    filter="url(#d14-glow-teal)"
                  />
                )}
              </svg>

              {/* STEP 2: Centerpiece Studio Hero Sprite (/assets/hero-14-hash-grinder.png) */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectConcept(byId('d1-4-hashing-signatures'), 0)}
                className="group relative flex flex-col items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A86] rounded-[12px] p-1"
                title="Inspect One-Way Cryptographic Hash Grinder & Avalanche Effect"
              >
                <div className="d14-grinder-body relative w-[148px] sm:w-[162px] h-[126px] sm:h-[138px] flex items-center justify-center">
                  <img
                    src="/assets/hero-14-hash-grinder.png"
                    alt="Cryptographic Hash Grinder"
                    className="relative z-10 w-full h-full object-contain drop-shadow-[0_10px_16px_rgba(14,138,134,0.24)] transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  {/* Soft floor reflection */}
                  <div className="absolute bottom-0.5 w-24 h-2.5 rounded-full bg-[#0E8A86]/15 blur-[3px]" />
                </div>
              </motion.button>

              {/* ARROW OUT (Teal Gradient Block Arrow + GSAP Digest Packet) */}
              <svg viewBox="0 0 38 28" className="hidden sm:block w-full h-7 overflow-visible pointer-events-none" fill="none">
                <defs>
                  <linearGradient id="d14-arrow-out-grad" x1="2" y1="14" x2="34" y2="14" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#14B8A6" />
                    <stop offset="100%" stopColor="#0C7D79" />
                  </linearGradient>
                  <filter id="d14-glow-teal-out" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur stdDeviation="2.2" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M2 10H22V5L35 14L22 23V18H2V10Z"
                  fill="url(#d14-arrow-out-grad)"
                  stroke="#115E59"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path id="d14-hash-out-path" d="M 2 14 L 32 14" stroke="none" fill="none" />
                {animationsEnabled && (
                  <circle
                    className="d14-hash-out-packet"
                    r="3.8"
                    opacity={0}
                    fill="#5EEAD4"
                    stroke="#FFFFFF"
                    strokeWidth="1.3"
                    filter="url(#d14-glow-teal-out)"
                  />
                )}
              </svg>

              {/* STEP 3: Fixed-Length Hash Output (Fingerprint + Barcode + 64 Hex + SHA-256 / HMAC / bcrypt) */}
              <div className="flex flex-col items-center text-center">
                <div className="text-[13px] font-extrabold text-[#0F172A] tracking-[-0.01em] mb-1.5">
                  Fixed-Length Hash Output
                </div>

                {/* Clickable Fingerprint + Digest Capsule (1:1 with JPG + Audit Fix: 64 hex chars) */}
                <motion.button
                  type="button"
                  whileHover={{ y: -1.5, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectConcept(byId('d1-4-hashing-signatures'), 0)}
                  className="group relative w-full flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A86] rounded-lg"
                  title="SHA-256 produces 256 bits = exactly 64 hexadecimal characters (0–9, a–f)"
                >
                  {/* Overlapping Biometric Fingerprint Medallion */}
                  <div className="relative z-10 w-[44px] h-[44px] rounded-full bg-white border-[1.7px] border-[#475569] group-hover:border-[#0E8A86] shadow-xs flex items-center justify-center shrink-0 -mr-3">
                    <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
                      <path
                        d="M10 17C10 12.2 13.6 8.5 18 8.5C22.4 8.5 26 12.2 26 17C26 21.8 25 25 23.2 27.5"
                        stroke="#334155"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M12.8 18C12.8 14.3 15.1 11.6 18 11.6C20.9 11.6 23.2 14.3 23.2 18C23.2 21.8 22 25.2 19.8 28"
                        stroke="#0E8A86"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M15.6 18.5C15.6 16.4 16.7 14.8 18 14.8C19.3 14.8 20.4 16.4 20.4 18.5C20.4 21.8 19.2 25 16.8 27.6"
                        stroke="#334155"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M18 18.2C18 21.2 16.8 24 14.5 26.2M10.4 22C11.4 20.5 12 18.8 12 16.8"
                        stroke="#0E8A86"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Metallic Digest Capsule with Barcode & 64-Hex Chars */}
                  <div className="flex-1 min-w-0 rounded-r-[9px] rounded-l-[4px] border-[1.7px] border-[#475569] group-hover:border-[#0E8A86] bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0] pl-3.5 pr-1.5 py-1.5 text-left transition-colors">
                    {/* Crisp vertical bit-bars matching 1.4 JPG */}
                    <div className="flex items-center gap-[2.5px] mb-1">
                      {[1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 1].map((strong, idx) => (
                        <span
                          key={idx}
                          className={`d14-hash-bar h-[8px] flex-1 rounded-[1px] ${
                            strong ? 'bg-[#475569]' : 'bg-[#94A3B8]'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[9.2px] font-mono-tech font-bold tracking-[-0.02em] text-[#0F172A] whitespace-nowrap">
                        9f86d081…e2b8
                      </span>
                      <span className="shrink-0 text-[8px] font-mono-tech font-extrabold text-[#0C7D79] bg-[#CCFBF1] px-1 py-[1px] rounded">
                        64 hex
                      </span>
                    </div>
                  </div>
                </motion.button>

                {/* Thin Vertical Connector Stem down to Pills (1:1 with JPG) */}
                <div className="w-[1.5px] h-3 bg-slate-400/75" />

                {/* 3 Interactive Algorithm Pills: SHA-256 | HMAC | bcrypt */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {[
                    { label: 'SHA-256', step: 0, tip: '256-bit (64 hex char) cryptographic integrity digest' },
                    { label: 'HMAC', step: 2, tip: 'Keyed-Hash Message Authentication Code & Digital Signatures' },
                    { label: 'bcrypt', step: 1, tip: 'Salted key-stretching password hash defeating Rainbow Tables' },
                  ].map(({ label, step, tip }) => (
                    <motion.button
                      key={label}
                      type="button"
                      whileHover={{ y: -1, scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onSelectConcept(byId('d1-4-hashing-signatures'), step)}
                      title={tip}
                      className="px-2 py-0.5 rounded-[7px] bg-[#E6F7F5] hover:bg-[#CCFBF1] border-[1.5px] border-[#0E8A86]/70 text-[10.5px] font-mono-tech font-extrabold text-[#0F172A] shadow-2xs transition-colors cursor-pointer"
                    >
                      {label}
                    </motion.button>
                  ))}
                </div>

                <div className="text-[11px] font-semibold text-[#334155] mt-1.5">One-way integrity check</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ====================================================================
          BOTTOM FULL-WIDTH ORANGE -> PURPLE PANEL:
          PKI TRUST TREE & HARDWARE / FUTURE CRYPTO
         ==================================================================== */}
      <section className="p-[2px] rounded-[15px] bg-gradient-to-r from-[#DF6B27] via-[#B45368] to-[#7D3FA0] shadow-[0_8px_24px_rgba(125,63,160,0.10)]">
        <div className="rounded-[13px] bg-gradient-to-r from-[#FFFCF9] via-[#FFFFFF] to-[#FCF9FF] overflow-hidden">
          {/* Signature 1.4 Orange -> Purple Top Bar + Centered Tab */}
          <div className="bg-gradient-to-r from-[#DF6B27] via-[#B45368] to-[#7D3FA0] h-[10px] w-full" />
          <div className="flex justify-center -mt-[1px] px-3">
            <div className="inline-flex items-center justify-center bg-gradient-to-r from-[#DF6B27] via-[#B45368] to-[#7D3FA0] text-white px-6 py-1.5 rounded-b-[11px] shadow-[0_3px_10px_rgba(125,63,160,0.22)]">
              <h2 className="text-[13px] sm:text-[14px] font-extrabold tracking-[0.05em] uppercase text-center">
                PKI TRUST TREE &amp; HARDWARE / FUTURE CRYPTO
              </h2>
            </div>
          </div>

          {/* 2-Column Split Interior */}
          <div className="px-4 pt-3 pb-4 grid grid-cols-1 lg:grid-cols-[47.5%_1fr] gap-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/90 items-stretch">
            {/* ================================================================
                BOTTOM-LEFT: PKI HIERARCHICAL TRUST TREE (ORANGE ACCENT)
               ================================================================ */}
            <div className="relative flex flex-col justify-between">
              <div className="flex items-center justify-center relative mb-1">
                <h3 className="text-[14px] font-extrabold tracking-[0.01em] text-[#C85A17] text-center">
                  PKI Hierarchical Trust Tree
                </h3>
                {renderBadges(
                  'd1-4-pki-certificates',
                  true,
                  'Wildcard (*.domain.com) covers subdomains of ONE domain; OCSP Stapling caches signed revocation status on the server',
                  '-top-0.5 right-0'
                )}
              </div>

              {/* Unified Precision Interactive SVG Tree (0px drift on dashed CRL/OCSP connectors) */}
              <div className="relative w-full flex-1 flex items-center justify-center">
                <svg
                  viewBox="0 0 526 198"
                  className="w-full h-auto max-h-[208px] overflow-visible select-none"
                  fill="none"
                >
                  <defs>
                    <filter id="d14-glow-orange" x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="2.2" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* 1. Dashed Orange Connectors: CRL -> Revoked Cert & OCSP -> Revoked Cert */}
                  <path
                    d="M 140 64 H 160 V 97 H 178"
                    stroke="#DF6B27"
                    strokeWidth="1.7"
                    strokeDasharray="3.5 3"
                    strokeLinecap="round"
                  />
                  <path
                    id="d14-pki-ocsp-path"
                    d="M 140 150 H 201 V 114"
                    stroke="#DF6B27"
                    strokeWidth="1.7"
                    strokeDasharray="3.5 3"
                    strokeLinecap="round"
                  />

                  {/* 2. Solid Dark-Slate Hierarchical Trust Branches */}
                  {/* Root -> Left Revoked Branch */}
                  <path d="M 261 42 V 60 H 201 V 80" stroke="#334155" strokeWidth="1.9" strokeLinejoin="round" />
                  {/* Root -> Intermediate CA -> Center Leaf (Primary animated path) */}
                  <path
                    id="d14-pki-chain-path"
                    d="M 261 42 V 60 H 321 V 136 V 150"
                    stroke="#334155"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  {/* Intermediate CA -> Left & Right Leaf Certs */}
                  <path d="M 261 150 V 136 H 381 V 150" stroke="#334155" strokeWidth="1.9" strokeLinejoin="round" />

                  {/* Animated GSAP Verification Packets (behind cert/callout nodes so connectors glow cleanly without occluding labels) */}
                  {animationsEnabled && (
                    <>
                      <circle
                        className="d14-pki-chain-dot"
                        r="3.8"
                        opacity={0}
                        fill="#DF6B27"
                        stroke="#FFFFFF"
                        strokeWidth="1.3"
                        filter="url(#d14-glow-orange)"
                      />
                      <circle
                        className="d14-pki-ocsp-dot"
                        r="3.2"
                        opacity={0}
                        fill="#F97316"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                    </>
                  )}

                  {/* 3. CLICKABLE CRL & OCSP CALLOUT BOXES (Jump to Step 3: Revocation & OCSP Stapling) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect CRL Certificate Revocation Lists and OCSP Stapling"
                    onClick={() => onSelectConcept(byId('d1-4-pki-certificates'), 3)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectConcept(byId('d1-4-pki-certificates'), 3);
                      }
                    }}
                    className="cursor-pointer group"
                  >
                    {/* CRL Box */}
                    <rect
                      x="12"
                      y="38"
                      width="128"
                      height="52"
                      rx="8"
                      fill="#FCE8D5"
                      stroke="#DF6B27"
                      strokeWidth="1.8"
                      className="transition-colors group-hover:fill-[#FBD8B8]"
                    />
                    <text x="128" y="61" textAnchor="end" fill="#0F172A" fontSize="13.5" fontWeight="800">
                      CRL
                    </text>
                    <text x="128" y="79" textAnchor="end" fill="#334155" fontSize="11" fontWeight="600">
                      Revocation List
                    </text>

                    {/* OCSP Box */}
                    <rect
                      x="12"
                      y="124"
                      width="128"
                      height="52"
                      rx="8"
                      fill="#FCE8D5"
                      stroke="#DF6B27"
                      strokeWidth="1.8"
                      className="transition-colors group-hover:fill-[#FBD8B8]"
                    />
                    <text x="128" y="147" textAnchor="end" fill="#0F172A" fontSize="13.5" fontWeight="800">
                      OCSP
                    </text>
                    <text x="128" y="165" textAnchor="end" fill="#334155" fontSize="11" fontWeight="600">
                      Real-time Status
                    </text>
                  </g>

                  {/* 4. CLICKABLE MAIN PKI TREE (Root CA -> Intermediate CA -> X.509 Leaf Certs) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect PKI Root of Trust, Intermediate CA, CSR and X.509 Certificates"
                    onClick={() => onSelectConcept(byId('d1-4-pki-certificates'), 0)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectConcept(byId('d1-4-pki-certificates'), 0);
                      }
                    }}
                    className="cursor-pointer group"
                  >
                    {/* ROOT CA CERTIFICATE NODE */}
                    <rect
                      x="237"
                      y="8"
                      width="48"
                      height="34"
                      rx="5"
                      fill="#FEF3C7"
                      stroke="#1E293B"
                      strokeWidth="1.8"
                      className="transition-colors group-hover:fill-[#FDE68A]"
                    />
                    <rect x="241" y="12" width="40" height="26" rx="2.5" stroke="#D97706" strokeWidth="1" fill="none" />
                    {/* Golden Crown */}
                    <path
                      d="M251 29L253 19L258 23.5L261 17.5L264 23.5L269 19L271 29H251Z"
                      fill="#F59E0B"
                      stroke="#78350F"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                    {/* Ribbon Seal */}
                    <path d="M273 39L271 47L275 45L279 47L277 39" fill="#F59E0B" stroke="#78350F" strokeWidth="1" />
                    <circle cx="275" cy="36" r="4.8" fill="#FBBF24" stroke="#78350F" strokeWidth="1.2" />
                    <text x="297" y="30" fill="#0F172A" fontSize="13.5" fontWeight="800">
                      Root CA
                    </text>

                    {/* LEFT REVOKED CERTIFICATE NODE */}
                    <rect
                      x="178"
                      y="80"
                      width="46"
                      height="34"
                      rx="4.5"
                      fill="#FFF5F5"
                      stroke="#1E293B"
                      strokeWidth="1.7"
                    />
                    <rect x="182" y="84" width="38" height="26" rx="2" stroke="#FCA5A5" strokeWidth="1" fill="none" />
                    <path d="M186 91H206M186 96H202M186 101H198" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
                    {/* Red Revoked X Ribbon Seal */}
                    <path d="M213 111L211 119L215 117L219 119L217 111" fill="#DC2626" stroke="#7F1D1D" strokeWidth="0.9" />
                    <circle cx="215" cy="108" r="5.5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.2" />
                    <path d="M212.8 105.8L217.2 110.2M217.2 105.8L212.8 110.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

                    {/* INTERMEDIATE CA NODE */}
                    <rect
                      x="298"
                      y="80"
                      width="46"
                      height="34"
                      rx="4.5"
                      fill="#FFEDD5"
                      stroke="#1E293B"
                      strokeWidth="1.8"
                      className="transition-colors group-hover:fill-[#FED7AA]"
                    />
                    <rect x="302" y="84" width="38" height="26" rx="2" stroke="#EA580C" strokeWidth="1" fill="none" />
                    <path d="M306 91H326M306 96H322M306 101H318" stroke="#7C2D12" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M332 111L330 119L334 117L338 119L336 111" fill="#EA580C" stroke="#7C2D12" strokeWidth="0.9" />
                    <circle cx="334" cy="108" r="5" fill="#FB923C" stroke="#7C2D12" strokeWidth="1.2" />
                    <text x="356" y="102" fill="#0F172A" fontSize="13" fontWeight="800">
                      Intermediate CA
                    </text>

                    {/* 3 LEAF X.509 CERTIFICATES (Web, Email, Code) */}
                    {[
                      { x: 238, label: 'Web' },
                      { x: 298, label: 'Email' },
                      { x: 358, label: 'Code' },
                    ].map(({ x, label }) => (
                      <g key={label}>
                        <rect
                          x={x}
                          y="150"
                          width="46"
                          height="34"
                          rx="4.5"
                          fill="#FEF9C3"
                          stroke="#1E293B"
                          strokeWidth="1.7"
                          className="transition-colors group-hover:fill-[#FEF08A]"
                        />
                        <rect x={x + 4} y="154" width="38" height="26" rx="2" stroke="#CA8A04" strokeWidth="0.9" fill="none" />
                        <path
                          d={`M${x + 8} 161H${x + 28}M${x + 8} 166H${x + 23}`}
                          stroke="#713F12"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                        />
                        <text x={x + 17} y="176" textAnchor="middle" fill="#1E293B" fontSize="7.4" fontWeight="800">
                          {label}
                        </text>
                        <path
                          d={`M${x + 34} 181L${x + 32} 189L${x + 36} 187L${x + 40} 189L${x + 38} 181`}
                          fill="#F59E0B"
                          stroke="#78350F"
                          strokeWidth="0.9"
                        />
                        <circle cx={x + 36} cy="178" r="4.6" fill="#FBBF24" stroke="#78350F" strokeWidth="1.1" />
                      </g>
                    ))}

                    {/* Right-side Leaf Group Title (1:1 with JPG) */}
                    <text x="414" y="165" fill="#0F172A" fontSize="12.5" fontWeight="800">
                      X.509 Certs
                    </text>
                    <text x="414" y="180" fill="#334155" fontSize="10.2" fontWeight="600">
                      (Web, Email, Code)
                    </text>
                  </g>
                </svg>
              </div>
            </div>

            {/* ================================================================
                BOTTOM-RIGHT: HARDWARE & ADVANCED CRYPTO (PURPLE ACCENT)
               ================================================================ */}
            <div className="pt-4 lg:pt-0 lg:pl-5 flex flex-col justify-between gap-2.5">
              <h3 className="text-[14px] font-extrabold tracking-[0.02em] text-[#6E3691] uppercase text-center">
                HARDWARE &amp; ADVANCED CRYPTO
              </h3>

              {/* 2x2 Hardware & Future Crypto Cards (1:1 with 1.4 JPG) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    title: 'TPM',
                    sub: 'Trusted Platform Module (Motherboard)',
                    icon: <TpmChipIcon />,
                    conceptId: 'd1-4-key-exchange-hardware',
                    step: 1,
                    tip: 'Motherboard security chip storing BitLocker disk keys & boot integrity measurements',
                  },
                  {
                    title: 'HSM',
                    sub: 'Hardware Security Module (Server)',
                    icon: <HsmServerIcon />,
                    conceptId: 'd1-4-key-exchange-hardware',
                    step: 1,
                    tip: 'Dedicated enterprise hardware appliance with cryptographic accelerators for CAs & servers',
                  },
                  {
                    title: 'Post-Quantum',
                    sub: 'Lattice-based, quantum-resistant',
                    icon: <PostQuantumShieldIcon />,
                    conceptId: 'd1-4-key-exchange-hardware',
                    step: 2,
                    tip: 'Quantum-resistant cryptography, Secure Enclave & hardware root protection',
                  },
                  {
                    title: 'Homomorphic & Steganography',
                    sub: 'Encrypted compute & hidden data',
                    icon: <HomomorphicStegoEyeIcon />,
                    conceptId: 'd1-4-obfuscation-blockchain',
                    step: 2,
                    tip: 'Compute directly on ciphertext & hide secret payloads inside covertext (images / MIC dots)',
                  },
                ].map(({ title, sub, icon, conceptId, step, tip }) => (
                  <motion.button
                    key={title}
                    type="button"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={() => onSelectConcept(byId(conceptId), step)}
                    title={tip}
                    className="group relative text-left bg-[#F5EFFA]/95 hover:bg-[#EDE3F7] rounded-[11px] border-[1.7px] border-[#8B5CA8]/70 hover:border-[#6E3691] px-3 py-2.5 shadow-[0_2px_8px_rgba(110,54,145,0.06)] hover:shadow-md transition-all flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0]"
                  >
                    {icon}
                    <div className="min-w-0">
                      <div className="text-[13px] font-extrabold text-[#0F172A] group-hover:text-[#5B21B6] leading-tight">
                        {title}
                      </div>
                      <div className="text-[10.8px] font-medium text-[#334155] leading-snug mt-0.5">{sub}</div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Compact Blockchain / Tokenization / Data Masking Pill */}
              <motion.button
                type="button"
                whileHover={{ y: -1.5, scale: 1.008 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectConcept(byId('d1-4-obfuscation-blockchain'), 0)}
                className="group relative w-full rounded-[11px] border-[1.7px] border-[#8B5CA8]/75 hover:border-[#6E3691] bg-gradient-to-r from-[#F3E8FF] via-[#FAF5FF] to-[#FFFFFF] hover:from-[#E9D5FF] hover:to-[#F5EFFA] px-3.5 py-2 shadow-2xs hover:shadow-md transition-all flex flex-wrap items-center justify-between gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D3FA0]"
                title="Inspect Tokenization (NO encryption), Data Masking & Hash-Chained Blockchain Ledger"
              >
                {renderBadges(
                  'd1-4-obfuscation-blockchain',
                  true,
                  'Exam Trap: Tokenization substitutes random NFC tokens via vault lookup — uses NO encryption and NO hashing!'
                )}
                <div className="flex items-center gap-2.5">
                  <BlockchainLedgerIcon />
                  <div className="text-left">
                    <div className="text-[12.2px] font-extrabold text-[#3B0764] leading-tight">
                      Blockchain, Tokenization &amp; Data Masking
                    </div>
                    <div className="text-[10.2px] font-medium text-[#475569]">
                      Hash-Chained Ledger · NFC Tokens (No Crypto) · Masked PII
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-mono-tech font-bold text-[#6E3691] bg-white px-2.5 py-0.5 rounded-full border border-purple-200 group-hover:border-purple-400 transition-colors">
                  Obfuscation →
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
