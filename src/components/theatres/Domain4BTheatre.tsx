import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { DeepDiveConcept } from '../../data/types';

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

export interface Domain4BTheatreProps {
  concept: DeepDiveConcept;
  activeStep: number;
  onSelectStep: (idx: number) => void;
  replayNonce: number;
}

/**
 * Bespoke Level-2 Illustrated Blueprint Theatres for every Objective 4.6, 4.7, 4.8, and 4.9 concept.
 * All SVG scenes use viewBox="0 0 860 300", clickable zones, and calm one-shot GSAP DrawSVG + MotionPath choreography.
 */
export const Domain4BTheatre: React.FC<Domain4BTheatreProps> = ({
  concept,
  activeStep,
  onSelectStep,
  replayNonce,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.scene-draw-path',
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.72, ease: 'power2.out', stagger: 0.08 },
      );

      gsap.fromTo(
        '.scene-pop-node',
        { scale: 0.94, opacity: 0.72, transformOrigin: 'center center' },
        { scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.5)' },
      );

      const packetNodes = stageRef.current?.querySelectorAll<SVGElement>('[data-packet-path]');
      packetNodes?.forEach((el) => {
        const pathSel = el.getAttribute('data-packet-path');
        if (!pathSel) return;
        const target = stageRef.current?.querySelector(pathSel);
        if (!target) return;
        gsap.fromTo(
          el,
          { opacity: 1 },
          {
            duration: 1.05,
            ease: 'power2.inOut',
            motionPath: { path: pathSel, align: pathSel, alignOrigin: [0.5, 0.5] },
          },
        );
      });
    },
    { scope: stageRef, dependencies: [concept.id, activeStep, replayNonce] },
  );

  const dim = (idx: number) => (activeStep === idx ? 1 : 0.46);
  const strokeHi = (idx: number, hex: string) => (activeStep === idx ? hex : '#CBD5E1');
  const strokeW = (idx: number) => (activeStep === idx ? 2.8 : 1.5);

  return (
    <div
      ref={stageRef}
      className="relative w-full rounded-2xl border border-slate-200/90 bg-[#F4F7FB] overflow-hidden shadow-inner"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* ====================================================================
          4.6-1: IDENTITY PROOFING, LIFECYCLE, LDAP X.500 & SAML vs OAUTH/OIDC
         ==================================================================== */}
      {concept.id === '46-proofing-federation' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: 3-Stage Proofing */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="20" width="192" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="18" y="20" width="192" height="32" rx="14" fill="#1E64B5" />
            <rect x="18" y="38" width="192" height="14" fill="#1E64B5" />
            <text x="114" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. 3-STAGE PROOFING</text>
            {[
              { y: 68, n: '1', t: 'Resolution', s: 'Uniquely identify person' },
              { y: 136, n: '2', t: 'Validation', s: 'Verify genuine gov ID' },
              { y: 204, n: '3', t: 'Attestation', s: 'Confirm live applicant' },
            ].map((st) => (
              <g key={st.n}>
                <rect x="30" y={st.y} width="168" height="52" rx="9" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
                <circle cx="48" cy={st.y + 26} r="11" fill="#1E64B5" />
                <text x="48" y={st.y + 30} textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="900">{st.n}</text>
                <text x="66" y={st.y + 22} fill="#0F172A" fontSize="11" fontWeight="800">{st.t}</text>
                <text x="66" y={st.y + 39} fill="#475569" fontSize="9.2" fontWeight="600">{st.s}</text>
              </g>
            ))}
          </g>

          <path id="pf-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M210 150 H236" stroke="#1E64B5" strokeWidth="2.8" />
          <polygon points="240,150 232,145 232,155" fill="#1E64B5" />
          {activeStep === 1 && <circle data-packet-path="#pf-p1" r="5" fill="#1E64B5" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 1: Provisioning -> Deprovisioning */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="242" y="20" width="180" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <rect x="242" y="20" width="180" height="32" rx="14" fill="#0E8A86" />
            <rect x="242" y="38" width="180" height="14" fill="#0E8A86" />
            <text x="332" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. ACCOUNT LIFECYCLE</text>
            <rect x="256" y="70" width="152" height="50" rx="9" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.4" />
            <text x="332" y="90" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">Provisioning</text>
            <text x="332" y="108" textAnchor="middle" fill="#475569" fontSize="9">Least-privilege onboarding</text>
            <rect x="256" y="138" width="152" height="50" rx="9" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.4" />
            <text x="332" y="158" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">Role Updates</text>
            <text x="332" y="176" textAnchor="middle" fill="#475569" fontSize="9">Stops privilege creep</text>
            <rect x="256" y="206" width="152" height="50" rx="9" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.4" />
            <text x="332" y="226" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="800">Deprovisioning</text>
            <text x="332" y="244" textAnchor="middle" fill="#475569" fontSize="9">Disable on offboarding</text>
          </g>

          <path id="pf-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M422 150 H448" stroke="#0E8A86" strokeWidth="2.8" />
          <polygon points="452,150 444,145 444,155" fill="#0E8A86" />
          {activeStep === 2 && <circle data-packet-path="#pf-p2" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 2: LDAP X.500 DIT Tree */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="454" y="20" width="184" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#1E64B5')} strokeWidth={strokeW(2)} />
            <rect x="454" y="20" width="184" height="32" rx="14" fill="#1E64B5" />
            <rect x="454" y="38" width="184" height="14" fill="#1E64B5" />
            <text x="546" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. LDAP X.500 DIT</text>
            <rect x="486" y="68" width="120" height="32" rx="8" fill="#162436" />
            <text x="546" y="88" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">dc=corp,dc=com</text>
            <path d="M546 100 V126 M504 126 H588 M504 126 V142 M588 126 V142" stroke="#1E64B5" strokeWidth="2" />
            <rect x="466" y="142" width="76" height="34" rx="7" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
            <text x="504" y="158" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="800">ou=SOC</text>
            <text x="504" y="170" textAnchor="middle" fill="#475569" fontSize="8">Container</text>
            <rect x="550" y="142" width="76" height="34" rx="7" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.4" />
            <text x="588" y="158" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontWeight="800">ou=HR</text>
            <text x="588" y="170" textAnchor="middle" fill="#475569" fontSize="8">Container</text>
            <path d="M504 176 V202" stroke="#1E64B5" strokeWidth="2" />
            <rect x="468" y="202" width="156" height="60" rx="8" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.6" />
            <text x="546" y="220" textAnchor="middle" fill="#0F766E" fontSize="9.2" fontWeight="800">Leaf Object (DN)</text>
            <text x="546" y="236" textAnchor="middle" fill="#0F172A" fontSize="8.3" fontWeight="700" fontFamily="JetBrains Mono, monospace">cn=Jane,ou=SOC,</text>
            <text x="546" y="249" textAnchor="middle" fill="#0F172A" fontSize="8.3" fontWeight="700" fontFamily="JetBrains Mono, monospace">dc=corp,dc=com</text>
          </g>

          <path id="pf-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M638 150 H662" stroke="#7D3FA0" strokeWidth="2.8" />
          <polygon points="666,150 658,145 658,155" fill="#7D3FA0" />
          {activeStep === 3 && <circle data-packet-path="#pf-p3" r="5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 3: SAML vs OAuth/OIDC */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="668" y="20" width="174" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <rect x="668" y="20" width="174" height="32" rx="14" fill="#7D3FA0" />
            <rect x="668" y="38" width="174" height="14" fill="#7D3FA0" />
            <text x="755" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. SSO FEDERATION</text>
            <rect x="680" y="68" width="150" height="86" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.8" />
            <text x="755" y="88" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">SAML 2.0 (XML)</text>
            <text x="755" y="106" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">Web Browser IdP &rarr; SP</text>
            <rect x="696" y="118" width="118" height="24" rx="6" fill="#DC2626" />
            <text x="755" y="133.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="800">NOT FOR MOBILE!</text>
            <rect x="680" y="170" width="150" height="94" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.8" />
            <text x="755" y="190" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">OAuth 2.0 + OIDC</text>
            <text x="755" y="208" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">OAuth = Authorization</text>
            <text x="755" y="224" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="600">OIDC = Authentication</text>
            <rect x="696" y="234" width="118" height="22" rx="6" fill="#0E8A86" />
            <text x="755" y="248.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="800">MOBILE &amp; API READY</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.6-2: INLINE 4-FACTOR MFA & BIOMETRICS FAR / FRR / CER CURVE
         ==================================================================== */}
      {concept.id === '46-mfa-biometrics' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Know + Have */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="18" y="18" width="212" height="124" rx="13" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="18" y="18" width="212" height="28" rx="13" fill="#1E64B5" />
            <rect x="18" y="34" width="212" height="12" fill="#1E64B5" />
            <text x="124" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. KNOW + HAVE FACTORS</text>
            <text x="32" y="68" fill="#0F172A" fontSize="11" fontWeight="800">Know: Passphrase / PIN</text>
            <text x="32" y="88" fill="#0F172A" fontSize="11" fontWeight="800">Have: FIDO2 / Smart Card</text>
            <rect x="30" y="102" width="188" height="28" rx="7" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.2" />
            <text x="124" y="120" textAnchor="middle" fill="#991B1B" fontSize="9.2" fontWeight="800">Pwd + PIN = 1 Factor (NOT MFA!)</text>
          </g>

          {/* Step 2: 4th Factor Somewhere You Are */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="18" y="156" width="212" height="126" rx="13" fill="#FFFFFF" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <rect x="18" y="156" width="212" height="28" rx="13" fill="#0E8A86" />
            <rect x="18" y="172" width="212" height="12" fill="#0E8A86" />
            <text x="124" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. 4TH FACTOR: LOCATION</text>
            <text x="32" y="206" fill="#0F766E" fontSize="11" fontWeight="800">&ldquo;Somewhere You Are&rdquo;</text>
            <text x="32" y="224" fill="#334155" fontSize="9.8" fontWeight="600">GPS + IP Geolocation Check</text>
            <rect x="30" y="236" width="188" height="34" rx="7" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.2" />
            <text x="124" y="251" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="800">Blocks Impossible Travel</text>
            <text x="124" y="264" textAnchor="middle" fill="#475569" fontSize="8.5">(NYC &rarr; Tokyo in 10 min)</text>
          </g>

          {/* Step 1: Center Biometrics FAR / FRR / CER Curve */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="248" y="18" width="352" height="264" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#7D3FA0')} strokeWidth={strokeW(1)} />
            <rect x="248" y="18" width="352" height="30" rx="14" fill="#7D3FA0" />
            <rect x="248" y="34" width="352" height="14" fill="#7D3FA0" />
            <text x="424" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. BIOMETRICS MATH TEMPLATE · FAR / FRR / CER</text>

            {/* Axes */}
            <path d="M292 72 V216 H564" stroke="#475569" strokeWidth="2" />
            <text x="282" y="144" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="700" transform="rotate(-90 282 144)">ERROR RATE %</text>
            <text x="428" y="234" textAnchor="middle" fill="#475569" fontSize="9.2" fontWeight="700">SCANNER SENSITIVITY &rarr;</text>

            {/* FAR Curve (High left -> Low right) */}
            <path id="mfa-far" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M300 84 Q380 120 554 206" stroke="#DC2626" strokeWidth="3.2" />
            <text x="328" y="88" fill="#DC2626" fontSize="10" fontWeight="800">FAR (Impostor Accepted)</text>

            {/* FRR Curve (Low left -> High right) */}
            <path id="mfa-frr" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M300 206 Q465 180 554 84" stroke="#1E64B5" strokeWidth="3.2" />
            <text x="478" y="88" fill="#1E64B5" fontSize="10" fontWeight="800">FRR (User Blocked)</text>

            {/* CER Intersection */}
            <circle cx="430" cy="158" r="8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
            <rect x="372" y="172" width="116" height="22" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.4" />
            <text x="430" y="186" textAnchor="middle" fill="#92400E" fontSize="9.2" fontWeight="900">CER (Lower = Better)</text>

            <rect x="268" y="246" width="312" height="24" rx="6" fill="#FAF5FF" stroke="#C084FC" strokeWidth="1.2" />
            <text x="424" y="261.5" textAnchor="middle" fill="#581C87" fontSize="9" fontWeight="800">
              Stores mathematical template (NOT raw photo) &bull; Cannot reset if stolen!
            </text>
          </g>

          {/* Step 3: Strict Inline Gate (No Bypass!) */}
          <path id="mfa-gate-p" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M600 150 H634" stroke="#0E8A86" strokeWidth="3" />
          <polygon points="638,150 630,144 630,156" fill="#0E8A86" />
          {activeStep === 3 && <circle data-packet-path="#mfa-gate-p" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.8" />}

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="640" y="18" width="202" height="264" rx="14" fill="#162436" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <text x="741" y="48" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">4. INLINE GATE</text>
            <rect x="662" y="66" width="158" height="44" rx="9" fill="#0E8A86" />
            <text x="741" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">MFA VERIFIED</text>
            <text x="741" y="101" textAnchor="middle" fill="#CCFBF1" fontSize="8.8">Before Any SSO Token</text>
            <path d="M741 112 V146" stroke="#5EEAD4" strokeWidth="2.5" />
            <polygon points="741,152 735,143 747,143" fill="#5EEAD4" />
            <rect x="662" y="154" width="158" height="44" rx="9" fill="#1E64B5" />
            <text x="741" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">MINT SAML / OIDC</text>
            <text x="741" y="189" textAnchor="middle" fill="#DBEAFE" fontSize="8.8">Authorized Session</text>
            <rect x="658" y="216" width="166" height="48" rx="8" fill="#7F1D1D" stroke="#F87171" strokeWidth="1.4" />
            <text x="741" y="236" textAnchor="middle" fill="#FECACA" fontSize="9.5" fontWeight="800">BYPASS BLOCKED</text>
            <text x="741" y="252" textAnchor="middle" fill="#FFFFFF" fontSize="8.5">No direct Proofing &rarr; SSO!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.6-3: PASSWORD SECURITY, ENTROPY, AGE/HISTORY, MANAGERS & FIDO2
         ==================================================================== */}
      {concept.id === '46-password-security' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 18,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              title: '1. ENTROPY & LENGTH',
              head: 'Passphrases Beat Short',
              code: 'correct-horse-92-orbit',
              l1: 'Defeats brute force & spraying',
              l2: 'Length > cryptic 8-char strings',
            },
            {
              idx: 1,
              x: 226,
              color: '#DF6B27',
              bg: '#FFF7ED',
              title: '2. AGE & HISTORY',
              head: 'Min Age Stops Cycling',
              code: 'Max: 60d | Min: 2d | Hist: 8',
              l1: '30/60/90d (or 7/15d high-sec)',
              l2: 'Min age blocks dummy cycling',
            },
            {
              idx: 2,
              x: 434,
              color: '#1E64B5',
              bg: '#EFF6FF',
              title: '3. PASSWORD MANAGER',
              head: 'Zero Password Reuse',
              code: 'AES-256 Encrypted Vault',
              l1: 'Unique per-site random creds',
              l2: 'URL auto-fill blocks phishing',
            },
            {
              idx: 3,
              x: 642,
              x2: 842,
              color: '#0E8A86',
              bg: '#F0FDFA',
              title: '4. PASSWORDLESS',
              head: 'FIDO2 / Passkeys / PIN',
              code: 'Hardware Asymmetric Key',
              l1: 'Private key stays in TPM/device',
              l2: 'Zero shared password on wire',
            },
          ].map((c, i) => (
            <g key={c.idx} onClick={() => onSelectStep(c.idx)} className={`cursor-pointer ${activeStep === c.idx ? 'scene-pop-node' : ''}`} opacity={dim(c.idx)}>
              <rect x={c.x} y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={strokeHi(c.idx, c.color)} strokeWidth={strokeW(c.idx)} />
              <rect x={c.x} y="24" width="196" height="32" rx="14" fill={c.color} />
              <rect x={c.x} y="42" width="196" height="14" fill={c.color} />
              <text x={c.x + 98} y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{c.title}</text>
              <text x={c.x + 98} y="82" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="800">{c.head}</text>
              <rect x={c.x + 14} y="100" width="168" height="44" rx="8" fill={c.bg} stroke={c.color} strokeWidth="1.4" />
              <text x={c.x + 98} y="126" textAnchor="middle" fill={c.color} fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {c.code}
              </text>
              <rect x={c.x + 14} y="162" width="168" height="44" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
              <text x={c.x + 98} y="188" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">{c.l1}</text>
              <rect x={c.x + 14} y="216" width="168" height="44" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
              <text x={c.x + 98} y="242" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="700">{c.l2}</text>
              {i < 3 && (
                <>
                  <path id={`pwd-a-${i}`} className={activeStep === i + 1 ? 'scene-draw-path' : ''} d={`M${c.x + 196} 150 H${c.x + 206}`} stroke={c.color} strokeWidth="2.8" />
                  {activeStep === i + 1 && <circle data-packet-path={`#pwd-a-${i}`} r="4.5" fill={c.color} stroke="#FFFFFF" strokeWidth="1.5" />}
                </>
              )}
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.6-4: ACCESS CONTROL MODELS (MAC / DAC / RBAC / RULE-BASED / ABAC)
         ==================================================================== */}
      {concept.id === '46-access-controls' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 20,
              y: 16,
              w: 400,
              h: 126,
              color: '#D97706',
              bg: '#FEF3C7',
              title: '1. LEAST PRIVILEGE & TIME-OF-DAY',
              a: 'Default Standard User (No Local Admin)',
              b: 'Logon hours enforce employee’s native global time zone',
            },
            {
              idx: 1,
              x: 440,
              y: 16,
              w: 400,
              h: 126,
              color: '#C8102E',
              bg: '#FEF2F2',
              title: '2. MAC (LABELS) vs. DAC (OWNER ACL)',
              a: 'MAC: OS enforces Confidential / Secret / Top Secret',
              b: 'DAC: Resource creator sets ACL permissions freely',
            },
            {
              idx: 2,
              x: 20,
              y: 158,
              w: 400,
              h: 126,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              title: '3. RBAC (JOB ROLE) vs. RULE-BASED (OBJECT RULE)',
              a: 'RBAC: Permissions tied to job role ("Payroll", "SOC")',
              b: 'Rule-Based: 9–5 lab hours, Chrome-only, firewall ACLs',
            },
            {
              idx: 3,
              x: 440,
              y: 158,
              w: 400,
              h: 126,
              color: '#0E8A86',
              bg: '#F0FDFA',
              title: '4. ABAC (DYNAMIC MULTI-ATTRIBUTE POLICY)',
              a: 'IF Subject(Dept=SOC) + Object(Secret) + Action(Read)',
              b: '+ Env(Corp VPN IP + Compliant MDM + 09:00–17:00) -> ALLOW',
            },
          ].map((q) => (
            <g key={q.idx} onClick={() => onSelectStep(q.idx)} className={`cursor-pointer ${activeStep === q.idx ? 'scene-pop-node' : ''}`} opacity={dim(q.idx)}>
              <rect x={q.x} y={q.y} width={q.w} height={q.h} rx="14" fill="#FFFFFF" stroke={strokeHi(q.idx, q.color)} strokeWidth={strokeW(q.idx)} />
              <rect x={q.x} y={q.y} width={q.w} height="30" rx="14" fill={q.color} />
              <rect x={q.x} y={q.y + 16} width={q.w} height="14" fill={q.color} />
              <text x={q.x + 16} y={q.y + 20} fill="#FFFFFF" fontSize="10.5" fontWeight="800">{q.title}</text>
              <rect x={q.x + 14} y={q.y + 42} width={q.w - 28} height="32" rx="8" fill={q.bg} />
              <text x={q.x + 26} y={q.y + 62} fill="#0F172A" fontSize="10.8" fontWeight="800">{q.a}</text>
              <rect x={q.x + 14} y={q.y + 82} width={q.w - 28} height="32" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
              <text x={q.x + 26} y={q.y + 102} fill="#334155" fontSize="10.4" fontWeight="600">{q.b}</text>
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.6-5: PAM VAULT & JUST-IN-TIME (JIT) EPHEMERAL ELEVATION
         ==================================================================== */}
      {concept.id === '46-pam-jit' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, x: 20, title: '1. SEALED PAM VAULT', sub: 'Primary Root Hidden', tag: 'NO STANDING ADMIN', color: '#D97706', bg: '#FEF3C7' },
            { idx: 1, x: 230, title: '2. JIT EPHEMERAL', sub: '30m Ticket Token', tag: 'AUTO-EXPIRES', color: '#1E64B5', bg: '#EFF6FF' },
            { idx: 2, x: 440, title: '3. AUTO-ROTATION', sub: 'New Secret Check-In', tag: 'SINGLE-USE KEY', color: '#0E8A86', bg: '#F0FDFA' },
            { idx: 3, x: 650, title: '4. SESSION RECORD', sub: 'Video + Keystrokes', tag: 'AUDIT TRAIL', color: '#7D3FA0', bg: '#FAF5FF' },
          ].map((b, i) => (
            <g key={b.idx} onClick={() => onSelectStep(b.idx)} className={`cursor-pointer ${activeStep === b.idx ? 'scene-pop-node' : ''}`} opacity={dim(b.idx)}>
              <rect x={b.x} y="44" width="188" height="212" rx="14" fill="#FFFFFF" stroke={strokeHi(b.idx, b.color)} strokeWidth={strokeW(b.idx)} />
              <rect x={b.x} y="44" width="188" height="34" rx="14" fill={b.color} />
              <rect x={b.x} y="62" width="188" height="16" fill={b.color} />
              <text x={b.x + 94} y="65" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">{b.title}</text>
              <rect x={b.x + 18} y="98" width="152" height="58" rx="10" fill={b.bg} stroke={b.color} strokeWidth="1.5" />
              <text x={b.x + 94} y="124" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">{b.sub}</text>
              <text x={b.x + 94} y="143" textAnchor="middle" fill={b.color} fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">{b.tag}</text>
              <rect x={b.x + 18} y="176" width="152" height="58" rx="9" fill="#162436" />
              <text x={b.x + 94} y="201" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="800">
                {i === 0 ? 'Admin uses standard acct' : i === 1 ? 'Brokered temp privilege' : i === 2 ? 'Kills leaked creds fast' : 'Full non-repudiation'}
              </text>
              <text x={b.x + 94} y="220" textAnchor="middle" fill="#CBD5E1" fontSize="8.8">
                {i === 0 ? 'Master pwd never seen' : i === 1 ? 'Vanishes after task' : i === 2 ? 'High-entropy rotate' : 'Compliance & IR proof'}
              </text>
              {i < 3 && (
                <>
                  <path id={`pam-l-${i}`} className={activeStep === i + 1 ? 'scene-draw-path' : ''} d={`M${b.x + 188} 150 H${b.x + 206}`} stroke={b.color} strokeWidth="3" />
                  <polygon points={`${b.x + 210},150 ${b.x + 202},144 ${b.x + 202},156`} fill={b.color} />
                  {activeStep === i + 1 && <circle data-packet-path={`#pam-l-${i}`} r="5" fill={b.color} stroke="#FFFFFF" strokeWidth="1.6" />}
                </>
              )}
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.7-1: AUTOMATION vs. SOAR ORCHESTRATION & HITL GOVERNANCE
         ==================================================================== */}
      {concept.id === '47-automation-vs-soar' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Single-Task Automation */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="24" width="244" height="118" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="24" width="244" height="28" rx="14" fill="#1E64B5" />
            <rect x="20" y="40" width="244" height="12" fill="#1E64B5" />
            <text x="142" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. AUTOMATION (SINGLE TASK)</text>
            <text x="36" y="76" fill="#0F172A" fontSize="11.5" fontWeight="800">1 Script &rarr; 1 Discrete Action</text>
            <text x="36" y="98" fill="#475569" fontSize="10" fontWeight="600">&bull; Reset user password</text>
            <text x="36" y="116" fill="#475569" fontSize="10" fontWeight="600">&bull; Parse 1 log / watch patch folder</text>
          </g>

          {/* Step 2: Email-to-Ticket & Admin Group Alert */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="20" y="160" width="244" height="118" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <rect x="20" y="160" width="244" height="28" rx="14" fill="#DF6B27" />
            <rect x="20" y="176" width="244" height="12" fill="#DF6B27" />
            <text x="142" y="178" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. TICKETING &amp; ADMIN ALERTS</text>
            <text x="36" y="212" fill="#0F172A" fontSize="11" fontWeight="800">Email-to-Ticket Auto-Route</text>
            <text x="36" y="232" fill="#475569" fontSize="9.8" fontWeight="600">Instant Alert: User Added to</text>
            <text x="36" y="249" fill="#C8102E" fontSize="10.2" fontWeight="800">Administrators Security Group!</text>
          </g>

          {/* Step 1: Center SOAR Orchestration Hub */}
          <path id="soar-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M264 84 C290 84, 290 150, 316 150" stroke="#0E8A86" strokeWidth="2.8" />
          {activeStep === 1 && <circle data-packet-path="#soar-p1" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.6" />}

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="318" y="24" width="276" height="254" rx="15" fill="#162436" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <text x="456" y="54" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">2. ORCHESTRATION / SOAR</text>
            <text x="456" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800">Multi-Tool REST API Playbook</text>
            {[
              { y: 94, label: 'EDR API -> Quarantine Host', bg: '#1E64B5' },
              { y: 140, label: 'NGFW API -> Block C2 IP', bg: '#0E8A86' },
              { y: 186, label: 'IAM API -> Revoke Tokens', bg: '#7D3FA0' },
              { y: 232, label: 'ITSM API -> Open Incident Ticket', bg: '#DF6B27' },
            ].map((api) => (
              <g key={api.label}>
                <rect x="342" y={api.y} width="228" height="34" rx="8" fill={api.bg} />
                <text x="456" y={api.y + 21} textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">{api.label}</text>
              </g>
            ))}
          </g>

          {/* Step 3: Human-in-the-Loop Governance */}
          <path id="soar-p3" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M594 150 H634" stroke="#7D3FA0" strokeWidth="3" />
          <polygon points="638,150 630,144 630,156" fill="#7D3FA0" />
          {activeStep === 3 && <circle data-packet-path="#soar-p3" r="5" fill="#7D3FA0" stroke="#FFFFFF" strokeWidth="1.6" />}

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="640" y="42" width="200" height="218" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <rect x="640" y="42" width="200" height="32" rx="14" fill="#7D3FA0" />
            <rect x="640" y="60" width="200" height="14" fill="#7D3FA0" />
            <text x="740" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4. SAFE GOVERNANCE</text>
            <rect x="656" y="92" width="168" height="58" rx="9" fill="#FAF5FF" stroke="#C084FC" strokeWidth="1.4" />
            <text x="740" y="114" textAnchor="middle" fill="#581C87" fontSize="11" fontWeight="800">Human-in-the-Loop</text>
            <text x="740" y="133" textAnchor="middle" fill="#475569" fontSize="9.2">Analyst approval on high-risk</text>
            <rect x="656" y="168" width="168" height="68" rx="9" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.4" />
            <text x="740" y="191" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">Extensive Lab Testing</text>
            <text x="740" y="210" textAnchor="middle" fill="#475569" fontSize="9.2">Never push untested playbooks</text>
            <text x="740" y="224" textAnchor="middle" fill="#475569" fontSize="9.2">straight to production!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.7-2: GUARDRAILS (AUTOMATED INPUT VALIDATION BLOCKING MISTAKES)
         ==================================================================== */}
      {concept.id === '47-guardrails-validation' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Admin Command Trigger */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="76" width="208" height="148" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="76" width="208" height="30" rx="14" fill="#1E64B5" />
            <rect x="20" y="92" width="208" height="14" fill="#1E64B5" />
            <text x="124" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. ADMIN INPUT TRIGGER</text>
            <rect x="34" y="122" width="180" height="44" rx="8" fill="#0F172A" />
            <text x="124" y="140" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">rm -rf /etc/prod</text>
            <text x="124" y="156" textAnchor="middle" fill="#94A3B8" fontSize="8.5">(Accidental typo!)</text>
            <text x="124" y="198" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">1 typo can hit 1,000 hosts</text>
          </g>

          <path id="gr-in" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M228 150 H282" stroke="#0E8A86" strokeWidth="3.2" />
          <polygon points="286,150 278,144 278,156" fill="#0E8A86" />
          {activeStep === 1 && <circle data-packet-path="#gr-in" r="5.5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.8" />}

          {/* Step 1: Center Guardrail Validator */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="290" y="34" width="240" height="232" rx="16" fill="#162436" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <text x="410" y="64" textAnchor="middle" fill="#5EEAD4" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">2. GUARDRAIL ENGINE</text>
            <text x="410" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800">Automated Input Validation</text>
            <rect x="312" y="102" width="196" height="40" rx="8" fill="#1E293B" stroke="#5EEAD4" strokeWidth="1.3" />
            <text x="410" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">Check Syntax &amp; Wildcards</text>
            <rect x="312" y="152" width="196" height="40" rx="8" fill="#1E293B" stroke="#5EEAD4" strokeWidth="1.3" />
            <text x="410" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">Verify Protected Paths (/etc)</text>
            <rect x="312" y="202" width="196" height="40" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.3" />
            <text x="410" y="226" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="800">Blocks Human Mistakes!</text>
          </g>

          {/* Branch Top: Step 2 Safe Abort */}
          <path id="gr-abort" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M530 112 C568 112, 568 84, 606 84" stroke="#DC2626" strokeWidth="3" />
          <polygon points="610,84 602,78 602,90" fill="#DC2626" />
          {activeStep === 2 && <circle data-packet-path="#gr-abort" r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.6" />}

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="614" y="24" width="226" height="118" rx="14" fill="#FEF2F2" stroke={strokeHi(2, '#DC2626')} strokeWidth={strokeW(2)} />
            <rect x="614" y="24" width="226" height="28" rx="14" fill="#DC2626" />
            <rect x="614" y="40" width="226" height="12" fill="#DC2626" />
            <text x="727" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. SAFE ABORT &amp; ALERT</text>
            <text x="727" y="78" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="800">DENIED: Protected Dir!</text>
            <text x="727" y="100" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">Halts before mutating state</text>
            <text x="727" y="120" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">Enterprise outage prevented</text>
          </g>

          {/* Branch Bottom: Step 3 Validated Baseline */}
          <path id="gr-pass" className={activeStep === 3 ? 'scene-draw-path' : ''} d="M530 188 C568 188, 568 216, 606 216" stroke="#10B981" strokeWidth="3" />
          <polygon points="610,216 602,210 602,222" fill="#10B981" />
          {activeStep === 3 && <circle data-packet-path="#gr-pass" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.6" />}

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="614" y="158" width="226" height="118" rx="14" fill="#ECFDF5" stroke={strokeHi(3, '#10B981')} strokeWidth={strokeW(3)} />
            <rect x="614" y="158" width="226" height="28" rx="14" fill="#059669" />
            <rect x="614" y="174" width="226" height="12" fill="#059669" />
            <text x="727" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4. VALIDATED EXECUTION</text>
            <text x="727" y="212" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">COMMIT APPROVED</text>
            <text x="727" y="234" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">Repeatable uniform baselines</text>
            <text x="727" y="254" textAnchor="middle" fill="#334155" fontSize="9.8" fontWeight="600">Speed + Safety guaranteed</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.7-3: 4 INDEPENDENT ENTERPRISE AUTOMATION USE-CASE LANES
         ==================================================================== */}
      {concept.id === '47-use-case-lanes' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              y: 16,
              color: '#1E64B5',
              bg: '#EFF6FF',
              lane: 'LANE 1 · PROVISION + CONFIG',
              left: 'New Hire / Patch Drop',
              right: 'Home Dir + Printer + Email · Router & Remote FW Scripts',
            },
            {
              idx: 1,
              y: 86,
              color: '#0E8A86',
              bg: '#F0FDFA',
              lane: 'LANE 2 · CLOUD SECURITY SCALE',
              left: 'Traffic Surge -> +8 VMs',
              right: 'Auto-Scale Virtual Firewalls in Lockstep (Up & Down!)',
            },
            {
              idx: 2,
              y: 156,
              color: '#DF6B27',
              bg: '#FFF7ED',
              lane: 'LANE 3 · 24/7 DISK SELF-HEAL',
              left: 'Disk 92% Full at 3 AM',
              right: 'Auto-Clear Temp Files -> Page On-Call ONLY If Script Fails',
            },
            {
              idx: 3,
              y: 226,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              lane: 'LANE 4 · SCHEDULE & CI/CD',
              left: '18:00 Window / Git Push',
              right: 'Disable Non-24/7 Services + Continuous Code Updates',
            },
          ].map((l) => (
            <g key={l.idx} onClick={() => onSelectStep(l.idx)} className={`cursor-pointer ${activeStep === l.idx ? 'scene-pop-node' : ''}`} opacity={dim(l.idx)}>
              <rect x="20" y={l.y} width="820" height="58" rx="12" fill="#FFFFFF" stroke={strokeHi(l.idx, l.color)} strokeWidth={strokeW(l.idx)} />
              <rect x="30" y={l.y + 10} width="206" height="38" rx="8" fill={l.color} />
              <text x="133" y={l.y + 26} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace">{l.lane}</text>
              <text x="133" y={l.y + 41} textAnchor="middle" fill="#F1F5F9" fontSize="9.5" fontWeight="700">{l.left}</text>
              <path id={`uc-p-${l.idx}`} className={activeStep === l.idx ? 'scene-draw-path' : ''} d={`M238 ${l.y + 29} H304`} stroke={l.color} strokeWidth="2.8" />
              <polygon points={`308,${l.y + 29} 300,${l.y + 23} 300,${l.y + 35}`} fill={l.color} />
              {activeStep === l.idx && <circle data-packet-path={`#uc-p-${l.idx}`} r="5" fill={l.color} stroke="#FFFFFF" strokeWidth="1.6" />}
              <rect x="314" y={l.y + 10} width="514" height="38" rx="8" fill={l.bg} stroke={`${l.color}66`} strokeWidth="1.2" />
              <text x="330" y={l.y + 33} fill="#0F172A" fontSize="11.5" fontWeight="800">{l.right}</text>
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.7-4: BENEFITS vs. TECHNICAL DEBT (SYMPTOM SCRIPT) & SPOF
         ==================================================================== */}
      {concept.id === '47-benefits-vs-techdebt' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Benefits */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="20" width="246" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#DF6B27')} strokeWidth={strokeW(0)} />
            <rect x="20" y="20" width="246" height="32" rx="14" fill="#DF6B27" />
            <rect x="20" y="38" width="246" height="14" fill="#DF6B27" />
            <text x="143" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">1. AUTOMATION BENEFITS</text>
            {[
              { y: 68, t: 'Speed', s: 'Seconds vs. hours containment' },
              { y: 120, t: 'Consistency', s: 'Zero human click variance' },
              { y: 172, t: 'Lower SOC Fatigue', s: 'Removes repetitive Tier-1 work' },
              { y: 224, t: 'Baseline Enforcement', s: 'Uniform security policies' },
            ].map((it) => (
              <g key={it.t}>
                <rect x="34" y={it.y} width="218" height="42" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.2" />
                <text x="48" y={it.y + 18} fill="#9A3412" fontSize="10.8" fontWeight="800">{it.t}</text>
                <text x="48" y={it.y + 34} fill="#475569" fontSize="9.2" fontWeight="600">{it.s}</text>
              </g>
            ))}
          </g>

          {/* Step 1: Technical Debt Symptom Loop (EXAM TRAP!) */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="284" y="20" width="286" height="260" rx="14" fill="#FFFFFF" stroke={strokeHi(1, '#D97706')} strokeWidth={strokeW(1)} />
            <rect x="284" y="20" width="286" height="32" rx="14" fill="#D97706" />
            <rect x="284" y="38" width="286" height="14" fill="#D97706" />
            <text x="427" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. TECHNICAL DEBT (EXAM TRAP!)</text>
            <rect x="304" y="70" width="246" height="46" rx="9" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1.6" />
            <text x="427" y="90" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="800">Root Bug: App Leaks Memory</text>
            <text x="427" y="106" textAnchor="middle" fill="#7F1D1D" fontSize="9.2">(Unfixed Underlying Cause!)</text>
            <path id="td-loop" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M427 118 V152" stroke="#D97706" strokeWidth="3" />
            <polygon points="427,156 421,148 433,148" fill="#D97706" />
            {activeStep === 1 && <circle data-packet-path="#td-loop" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.6" />}
            <rect x="304" y="158" width="246" height="52" rx="9" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.6" />
            <text x="427" y="180" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">Band-Aid Cron Restart Script</text>
            <text x="427" y="198" textAnchor="middle" fill="#78350F" fontSize="9.2">Hides symptom instead of fixing code</text>
            <rect x="304" y="224" width="246" height="40" rx="8" fill="#162436" />
            <text x="427" y="248" textAnchor="middle" fill="#FDE68A" fontSize="9.8" fontWeight="800">Brittle Workarounds Pile Up Over Time!</text>
          </g>

          {/* Step 2 & 3: SPOF + Ongoing Maintenance */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="588" y="20" width="252" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(2, '#C8102E')} strokeWidth={strokeW(2)} />
            <rect x="588" y="20" width="252" height="28" rx="14" fill="#C8102E" />
            <rect x="588" y="36" width="252" height="12" fill="#C8102E" />
            <text x="714" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">3. SINGLE POINT OF FAILURE</text>
            <text x="714" y="74" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="800">Central SOAR Outage</text>
            <text x="714" y="96" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">Stalls ALL linked EDR/FW tools</text>
            <text x="714" y="116" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">Bad script spreads globally fast</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="588" y="158" width="252" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <rect x="588" y="158" width="252" height="28" rx="14" fill="#7D3FA0" />
            <rect x="588" y="174" width="252" height="12" fill="#7D3FA0" />
            <text x="714" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4. COST &amp; ONGOING DRIFT</text>
            <text x="714" y="212" textAnchor="middle" fill="#581C87" fontSize="11.5" fontWeight="800">Dedicated Engineering Needed</text>
            <text x="714" y="234" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">High upfront setup &amp; API cost</text>
            <text x="714" y="254" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">OS &amp; scripting updates break code</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.8-1: NIST SP 800-61 6-PHASE LIFECYCLE, GO BAG & SANDBOX EVASION
         ==================================================================== */}
      {concept.id === '48-nist-ir-lifecycle' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Top Standard Banner */}
          <rect x="20" y="12" width="820" height="32" rx="9" fill="#162436" />
          <text x="430" y="32" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            NIST SP 800-61 REV 2 (COMPUTER SECURITY INCIDENT HANDLING GUIDE) — NOT NIST CSF!
          </text>

          {[
            {
              idx: 0,
              x: 20,
              w: 196,
              color: '#1E64B5',
              bg: '#EFF6FF',
              head: '1. PREPARATION',
              sub: 'Incident Go Bag',
              lines: ['Forensic laptop & media', 'Camera, diagrams, hashes', 'Known-good OS images'],
            },
            {
              idx: 1,
              x: 228,
              w: 196,
              color: '#0E8A86',
              bg: '#F0FDFA',
              head: '2. DETECT & ANALYZE',
              sub: 'Sandbox Evasion Trap',
              lines: ['Triage alerts & scope', 'Detonate in Sandbox VM', 'Watch VM self-delete!'],
            },
            {
              idx: 2,
              x: 436,
              w: 196,
              color: '#DF6B27',
              bg: '#FFF7ED',
              head: '3-5. CONTAIN->RECOVER',
              sub: 'Isolate & Reimage',
              lines: ['Quarantine & segment', 'Fix ALL root causes', 'Reimage clean OS media'],
            },
            {
              idx: 3,
              x: 644,
              w: 196,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              head: '6. LESSONS LEARNED',
              sub: 'Post-Mortem ASAP',
              lines: ['Meet while memory fresh', 'Update playbooks/rules', 'Feeds back into Phase 1'],
            },
          ].map((p, i) => (
            <g key={p.idx} onClick={() => onSelectStep(p.idx)} className={`cursor-pointer ${activeStep === p.idx ? 'scene-pop-node' : ''}`} opacity={dim(p.idx)}>
              <rect x={p.x} y="60" width={p.w} height="222" rx="14" fill="#FFFFFF" stroke={strokeHi(p.idx, p.color)} strokeWidth={strokeW(p.idx)} />
              <rect x={p.x} y="60" width={p.w} height="34" rx="14" fill={p.color} />
              <rect x={p.x} y="78" width={p.w} height="16" fill={p.color} />
              <text x={p.x + p.w / 2} y="82" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{p.head}</text>
              <rect x={p.x + 14} y="108" width={p.w - 28} height="30" rx="7" fill={p.bg} stroke={p.color} strokeWidth="1.2" />
              <text x={p.x + p.w / 2} y="127" textAnchor="middle" fill={p.color} fontSize="10.2" fontWeight="800">{p.sub}</text>
              {p.lines.map((ln, li) => (
                <text key={ln} x={p.x + 16} y={166 + li * 34} fill="#334155" fontSize="10" fontWeight="700">
                  &bull; {ln}
                </text>
              ))}
              {i < 3 && (
                <>
                  <path id={`ir-st-${i}`} className={activeStep === i + 1 ? 'scene-draw-path' : ''} d={`M${p.x + p.w} 170 H${p.x + p.w + 10}`} stroke={p.color} strokeWidth="3" />
                  {activeStep === i + 1 && <circle data-packet-path={`#ir-st-${i}`} r="4.5" fill={p.color} stroke="#FFFFFF" strokeWidth="1.5" />}
                </>
              )}
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.8-2: INCIDENT PLANNING (TABLETOPS, SIMULATIONS, PHISH & HUNTING)
         ==================================================================== */}
      {concept.id === '48-incident-planning' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 20,
              y: 18,
              color: '#1E64B5',
              bg: '#EFF6FF',
              title: '1. TABLETOP EXERCISES',
              tag: 'LOW COST · VERBAL',
              l1: 'Conference-room scenario walkthrough',
              l2: 'Aligns SOC, IT, Legal & PR with zero downtime',
            },
            {
              idx: 1,
              x: 440,
              y: 18,
              color: '#DF6B27',
              bg: '#FFF7ED',
              title: '2. SIMULATIONS (MOCK ATTACKS)',
              tag: 'TEST SYSTEMS ONLY!',
              l1: 'Help-desk password reset & mock exfiltration',
              l2: 'Never risk crashing production; always run post-review',
            },
            {
              idx: 2,
              x: 20,
              y: 160,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              title: '3. PHISHING SIMULATIONS',
              tag: 'DUAL VALIDATION',
              l1: 'Tracks employee click rates for targeted training',
              l2: 'Tests whether email security filters catch lures',
            },
            {
              idx: 3,
              x: 440,
              y: 160,
              color: '#0E8A86',
              bg: '#F0FDFA',
              title: '4. THREAT HUNTING & ROOT CAUSES',
              tag: 'PROACTIVE PRE-BREACH',
              l1: 'Actively hunt CVEs, unpatched hosts & rogue FW rules',
              l2: 'Always check for MULTIPLE root causes post-incident',
            },
          ].map((q) => (
            <g key={q.idx} onClick={() => onSelectStep(q.idx)} className={`cursor-pointer ${activeStep === q.idx ? 'scene-pop-node' : ''}`} opacity={dim(q.idx)}>
              <rect x={q.x} y={q.y} width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(q.idx, q.color)} strokeWidth={strokeW(q.idx)} />
              <rect x={q.x} y={q.y} width="400" height="30" rx="14" fill={q.color} />
              <rect x={q.x} y={q.y + 16} width="400" height="14" fill={q.color} />
              <text x={q.x + 16} y={q.y + 20} fill="#FFFFFF" fontSize="10.5" fontWeight="800">{q.title}</text>
              <rect x={q.x + 266} y={q.y + 6} width="122" height="18" rx="9" fill="rgba(255,255,255,0.22)" />
              <text x={q.x + 327} y={q.y + 18.5} textAnchor="middle" fill="#FFFFFF" fontSize="8.2" fontWeight="800" fontFamily="JetBrains Mono, monospace">{q.tag}</text>
              <rect x={q.x + 16} y={q.y + 44} width="368" height="30" rx="7" fill={q.bg} />
              <text x={q.x + 28} y={q.y + 63} fill="#0F172A" fontSize="10.8" fontWeight="800">{q.l1}</text>
              <text x={q.x + 28} y={q.y + 101} fill="#475569" fontSize="10.4" fontWeight="600">{q.l2}</text>
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.8-3: RFC 3227 ORDER OF VOLATILITY, LIVE ACQUISITION & FARADAY BAG
         ==================================================================== */}
      {concept.id === '48-order-of-volatility' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Left: RFC 3227 Inverted Pyramid */}
          <rect x="20" y="16" width="490" height="268" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
          <text x="40" y="40" fill="#581C87" fontSize="11.5" fontWeight="800">RFC 3227 ORDER OF VOLATILITY (CAPTURE TOP FIRST)</text>

          {/* Tier 1-2: Step 0 */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <polygon points="44,54 486,54 464,96 66,96" fill="#581C87" stroke={activeStep === 0 ? '#F59E0B' : 'none'} strokeWidth="2.5" />
            <text x="265" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">1. CPU REGISTERS &amp; CACHE (Nanoseconds)</text>
            <polygon points="68,100 462,100 438,142 92,142" fill="#6B21A8" stroke={activeStep === 0 ? '#F59E0B' : 'none'} strokeWidth="2.5" />
            <text x="265" y="125" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">2. RAM / SYSTEM MEMORY (Processes, Keys)</text>
          </g>

          {/* Tier 3: Step 1 */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <polygon points="94,146 436,146 410,188 120,188" fill="#7D3FA0" stroke={activeStep === 1 ? '#F59E0B' : 'none'} strokeWidth="2.5" />
            <text x="265" y="171" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="800">3. NETWORK STATE (Sockets, Routing, ARP)</text>
          </g>

          {/* Tier 4-5: Step 2 */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <polygon points="122,192 408,192 380,232 150,232" fill="#9333EA" stroke={activeStep === 2 ? '#F59E0B' : 'none'} strokeWidth="2.5" />
            <text x="265" y="216" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">4. LOCAL DISK, TEMP &amp; VM SNAPSHOTS</text>
            <polygon points="154,236 376,236 346,272 184,272" fill="#A855F7" stroke={activeStep === 2 ? '#F59E0B' : 'none'} strokeWidth="2.5" />
            <text x="265" y="258" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">5. ARCHIVAL TAPE (Last)</text>
          </g>

          {/* Right: Step 3 Live Acquisition + Faraday Bag */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="530" y="16" width="310" height="126" rx="14" fill="#FFFBEB" stroke={strokeHi(3, '#D97706')} strokeWidth={strokeW(3)} />
            <rect x="530" y="16" width="310" height="28" rx="14" fill="#D97706" />
            <rect x="530" y="32" width="310" height="12" fill="#D97706" />
            <text x="685" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4A. LIVE ACQUISITION (FDE LAPTOP)</text>
            <text x="548" y="70" fill="#92400E" fontSize="11.5" fontWeight="800">DO NOT PULL THE POWER PLUG!</text>
            <text x="548" y="92" fill="#334155" fontSize="10" fontWeight="600">Powering off BitLocker/FileVault locks</text>
            <text x="548" y="110" fill="#334155" fontSize="10" fontWeight="600">the encrypted disk &amp; wipes RAM keys.</text>
            <text x="548" y="130" fill="#0F172A" fontSize="10" fontWeight="800">&rarr; Acquire RAM &amp; decrypted disk LIVE!</text>

            <rect x="530" y="158" width="310" height="126" rx="14" fill="#F0FDFA" stroke={strokeHi(3, '#0E8A86')} strokeWidth={strokeW(3)} />
            <rect x="530" y="158" width="310" height="28" rx="14" fill="#0E8A86" />
            <rect x="530" y="174" width="310" height="12" fill="#0E8A86" />
            <text x="685" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">4B. MOBILE FARADAY BAG DEFENSE</text>
            <text x="548" y="212" fill="#0F766E" fontSize="11.5" fontWeight="800">BLOCK REMOTE WIPE SIGNALS!</text>
            <text x="548" y="234" fill="#334155" fontSize="10" fontWeight="600">Seized smartphones can be remotely</text>
            <text x="548" y="252" fill="#334155" fontSize="10" fontWeight="600">wiped over cellular/Wi-Fi in seconds.</text>
            <text x="548" y="272" fill="#0F172A" fontSize="10" fontWeight="800">&rarr; Seal inside RF-blocking Faraday bag!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.8-4: DIGITAL FORENSICS PRESERVATION, HASHING & 4-PART REPORT
         ==================================================================== */}
      {concept.id === '48-forensics-preservation' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 18,
              color: '#1E64B5',
              bg: '#EFF6FF',
              title: '1. WRITE-BLOCKER + dd',
              h: 'Bit-Level Imaging',
              b1: 'Read-only hardware blocker',
              b2: 'Captures unallocated sectors',
              b3: 'NEVER analyze original!',
            },
            {
              idx: 1,
              x: 226,
              color: '#0E8A86',
              bg: '#F0FDFA',
              title: '2. SHA-256 HASHING',
              h: '0-Bit Integrity Proof',
              b1: 'Hash original drive first',
              b2: 'Hash bit-level copy second',
              b3: 'Exact digest = zero tamper',
            },
            {
              idx: 2,
              x: 434,
              color: '#DF6B27',
              bg: '#FFF7ED',
              title: '3. CHAIN OF CUSTODY',
              h: 'Every Handoff Logged',
              b1: 'Who collected & handled it',
              b2: 'Timestamps + signatures',
              b3: 'Locked evidence storage',
            },
            {
              idx: 3,
              x: 642,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              title: '4. 4-PART REPORT',
              h: 'Court-Ready Output',
              b1: '1. Executive Summary',
              b2: '2. Acquisition  3. Analysis',
              b3: '4. Objective Conclusion',
            },
          ].map((c, i) => (
            <g key={c.idx} onClick={() => onSelectStep(c.idx)} className={`cursor-pointer ${activeStep === c.idx ? 'scene-pop-node' : ''}`} opacity={dim(c.idx)}>
              <rect x={c.x} y="24" width="196" height="252" rx="14" fill="#FFFFFF" stroke={strokeHi(c.idx, c.color)} strokeWidth={strokeW(c.idx)} />
              <rect x={c.x} y="24" width="196" height="34" rx="14" fill={c.color} />
              <rect x={c.x} y="42" width="196" height="16" fill={c.color} />
              <text x={c.x + 98} y="45" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">{c.title}</text>
              <rect x={c.x + 14} y="74" width="168" height="36" rx="8" fill={c.bg} stroke={c.color} strokeWidth="1.2" />
              <text x={c.x + 98} y="96" textAnchor="middle" fill={c.color} fontSize="11" fontWeight="800">{c.h}</text>
              <text x={c.x + 18} y="142" fill="#1E293B" fontSize="10.2" fontWeight="700">&bull; {c.b1}</text>
              <text x={c.x + 18} y="182" fill="#1E293B" fontSize="10.2" fontWeight="700">&bull; {c.b2}</text>
              <text x={c.x + 18} y="222" fill="#0F172A" fontSize="10.2" fontWeight="800">&bull; {c.b3}</text>
              {i < 3 && (
                <>
                  <path id={`fp-p-${i}`} className={activeStep === i + 1 ? 'scene-draw-path' : ''} d={`M${c.x + 196} 150 H${c.x + 206}`} stroke={c.color} strokeWidth="2.8" />
                  {activeStep === i + 1 && <circle data-packet-path={`#fp-p-${i}`} r="4.5" fill={c.color} stroke="#FFFFFF" strokeWidth="1.5" />}
                </>
              )}
            </g>
          ))}
        </svg>
      )}

      {/* ====================================================================
          4.8-5: E-DISCOVERY (COLLECT ONLY!) vs. FORENSICS & LEGAL HOLD
         ==================================================================== */}
      {concept.id === '48-ediscovery-legal-hold' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Legal Hold */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="56" width="184" height="188" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="56" width="184" height="32" rx="14" fill="#1E64B5" />
            <rect x="20" y="74" width="184" height="14" fill="#1E64B5" />
            <text x="112" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. LEGAL HOLD</text>
            <text x="112" y="118" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">Freeze Deletion</text>
            <text x="112" y="142" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">Suspends routine purge</text>
            <text x="112" y="160" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">of emails, logs &amp; drives</text>
            <rect x="36" y="184" width="152" height="40" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="112" y="208" textAnchor="middle" fill="#1E3A8A" fontSize="9.8" fontWeight="800">Preserves Relevant ESI</text>
          </g>

          <path id="ed-p1" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M204 150 H238" stroke="#DF6B27" strokeWidth="3" />
          <polygon points="242,150 234,144 234,156" fill="#DF6B27" />
          {activeStep === 1 && <circle data-packet-path="#ed-p1" r="5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.6" />}

          {/* Step 1: e-Discovery (NO ANALYSIS!) */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="244" y="26" width="218" height="248" rx="14" fill="#FFF7ED" stroke={strokeHi(1, '#DF6B27')} strokeWidth={strokeW(1)} />
            <rect x="244" y="26" width="218" height="34" rx="14" fill="#DF6B27" />
            <rect x="244" y="44" width="218" height="16" fill="#DF6B27" />
            <text x="353" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. e-DISCOVERY</text>
            <rect x="264" y="76" width="178" height="36" rx="8" fill="#DC2626" />
            <text x="353" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">COLLECT ONLY — NO ANALYSIS!</text>
            <text x="262" y="140" fill="#0F172A" fontSize="10.5" fontWeight="700">&bull; Collects &amp; packages ESI</text>
            <text x="262" y="168" fill="#0F172A" fontSize="10.5" fontWeight="700">&bull; Format conversion (PST/PDF)</text>
            <text x="262" y="196" fill="#0F172A" fontSize="10.5" fontWeight="700">&bull; Loads into ESI Repository</text>
            <text x="262" y="226" fill="#9A3412" fontSize="10" fontWeight="800">&bull; Does NOT carve/undelete files</text>
            <text x="262" y="252" fill="#475569" fontSize="9.5" fontWeight="600">Hands verified images &rarr;</text>
          </g>

          <path id="ed-p2" className={activeStep === 2 ? 'scene-draw-path' : ''} d="M462 150 H494" stroke="#0E8A86" strokeWidth="3" />
          <polygon points="498,150 490,144 490,156" fill="#0E8A86" />
          {activeStep === 2 && <circle data-packet-path="#ed-p2" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.6" />}

          {/* Step 2: Digital Forensics Handoff */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="500" y="26" width="178" height="248" rx="14" fill="#F0FDFA" stroke={strokeHi(2, '#0E8A86')} strokeWidth={strokeW(2)} />
            <rect x="500" y="26" width="178" height="34" rx="14" fill="#0E8A86" />
            <rect x="500" y="44" width="178" height="16" fill="#0E8A86" />
            <text x="589" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">3. FORENSICS</text>
            <text x="589" y="92" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="800">Deep Investigation</text>
            <text x="514" y="130" fill="#0F172A" fontSize="10.2" fontWeight="700">&bull; Analyzes bit copies</text>
            <text x="514" y="160" fill="#0F172A" fontSize="10.2" fontWeight="700">&bull; Undeletes files</text>
            <text x="514" y="190" fill="#0F172A" fontSize="10.2" fontWeight="700">&bull; Recycle Bin / Temp</text>
            <text x="514" y="220" fill="#0F172A" fontSize="10.2" fontWeight="700">&bull; Timeline attribution</text>
            <text x="514" y="250" fill="#0F766E" fontSize="10" fontWeight="800">&bull; 4-Part Report</text>
          </g>

          {/* Step 3: Data Custodian Admissibility */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="694" y="56" width="146" height="188" rx="14" fill="#162436" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <text x="767" y="88" textAnchor="middle" fill="#E9D5FF" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">4. ADMISSIBLE</text>
            <text x="767" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">Data Custodian</text>
            <text x="767" y="150" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">Executes Hold</text>
            <text x="767" y="172" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">Preserves Hashes</text>
            <text x="767" y="194" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">Signs Custody Log</text>
            <rect x="712" y="208" width="110" height="22" rx="6" fill="#10B981" />
            <text x="767" y="222.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="800">COURT READY</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.9-1: NETWORK INFRASTRUCTURE (FW/SNORT/SWITCH/AP) & OS /var/log
         ==================================================================== */}
      {concept.id === '49-network-infra-logs' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            { idx: 0, y: 18, color: '#1E64B5', bg: '#EFF6FF', title: '1. Firewall & NGFW Logs', sub: 'L7 App Name · Blocked URLs · MAC · DNS Sinkhole' },
            { idx: 1, y: 88, color: '#C8102E', bg: '#FEF2F2', title: '2. Snort IPS / IDS Logs', sub: 'Signature SID · Attack Class · Src/Dst IP+Port · Drop' },
            { idx: 2, y: 158, color: '#0E8A86', bg: '#F0FDFA', title: '3. Switch / Router / Wireless AP', sub: 'Routing Changes · AP Auth Fail · Gi0/8 60s SYN Block!' },
            { idx: 3, y: 228, color: '#7D3FA0', bg: '#FAF5FF', title: '4. OS /var/log, Windows & Vuln', sub: 'Disabled Services · Guest Acct · World-Readable NFS' },
          ].map((s) => (
            <g key={s.idx} onClick={() => onSelectStep(s.idx)} className={`cursor-pointer ${activeStep === s.idx ? 'scene-pop-node' : ''}`} opacity={dim(s.idx)}>
              <rect x="20" y={s.y} width="468" height="58" rx="12" fill="#FFFFFF" stroke={strokeHi(s.idx, s.color)} strokeWidth={strokeW(s.idx)} />
              <rect x="20" y={s.y} width="12" height="58" rx="6" fill={s.color} />
              <text x="46" y={s.y + 24} fill="#0F172A" fontSize="12" fontWeight="800">{s.title}</text>
              <text x="46" y={s.y + 44} fill="#475569" fontSize="10.2" fontWeight="600">{s.sub}</text>
              <path
                id={`nl-stream-${s.idx}`}
                className={activeStep === s.idx ? 'scene-draw-path' : ''}
                d={`M488 ${s.y + 29} C548 ${s.y + 29}, 554 150, 610 150`}
                stroke={s.color}
                strokeWidth="2.8"
              />
              {activeStep === s.idx && <circle data-packet-path={`#nl-stream-${s.idx}`} r="5.5" fill={s.color} stroke="#FFFFFF" strokeWidth="1.8" />}
            </g>
          ))}

          {/* Right Correlated SIEM Collector */}
          <rect x="614" y="42" width="226" height="216" rx="16" fill="#162436" stroke="#3B82F6" strokeWidth="2" />
          <text x="727" y="76" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace">UNIFIED COLLECTOR</text>
          <text x="727" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">NTP-Synced SIEM</text>
          <rect x="636" y="122" width="182" height="44" rx="9" fill="#1E293B" stroke="#5EEAD4" strokeWidth="1.2" />
          <text x="727" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">Cross-Layer Correlation</text>
          <text x="727" y="157" textAnchor="middle" fill="#94A3B8" fontSize="8.8">Switch + FW + Snort + Host</text>
          <rect x="636" y="182" width="182" height="54" rx="9" fill="#0E8A86" />
          <text x="727" y="205" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">Attack Timeline Rebuilt</text>
          <text x="727" y="222" textAnchor="middle" fill="#CCFBF1" fontSize="8.8">Exact millisecond sequence</text>
        </svg>
      )}

      {/* ====================================================================
          4.9-2: SIEM SELECTIVE LOGGING, REAL-TIME DASHBOARD vs AUTO REPORTS
         ==================================================================== */}
      {concept.id === '49-siem-dashboards-reports' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Step 0: Selective Logging + NTP */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="20" y="54" width="212" height="192" rx="14" fill="#FFFFFF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <rect x="20" y="54" width="212" height="32" rx="14" fill="#1E64B5" />
            <rect x="20" y="72" width="212" height="14" fill="#1E64B5" />
            <text x="126" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">1. SELECTIVE LOGGING</text>
            <text x="126" y="114" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">NTP + Signal Filtering</text>
            <text x="126" y="140" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">Drops redundant noise</text>
            <text x="126" y="160" textAnchor="middle" fill="#475569" fontSize="9.8" fontWeight="600">Saves SIEM TB storage</text>
            <rect x="38" y="182" width="176" height="44" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="126" y="208" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="800">High-Value Events Only</text>
          </g>

          {/* Branch to Step 1: Security Dashboards */}
          <path id="sd-top" className={activeStep === 1 ? 'scene-draw-path' : ''} d="M232 122 C270 122, 270 84, 306 84" stroke="#0E8A86" strokeWidth="3" />
          <polygon points="310,84 302,78 302,90" fill="#0E8A86" />
          {activeStep === 1 && <circle data-packet-path="#sd-top" r="5" fill="#0E8A86" stroke="#FFFFFF" strokeWidth="1.6" />}

          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="314" y="18" width="526" height="122" rx="14" fill="#F0FDFA" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <rect x="314" y="18" width="526" height="30" rx="14" fill="#0E8A86" />
            <rect x="314" y="34" width="526" height="14" fill="#0E8A86" />
            <text x="332" y="38" fill="#FFFFFF" fontSize="10.5" fontWeight="800">2. SECURITY DASHBOARDS (LIVE SOC WALLBOARD)</text>
            <rect x="656" y="24" width="172" height="18" rx="9" fill="#DC2626" />
            <text x="742" y="36.5" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="900">NO LONG-TERM HISTORY!</text>
            <text x="334" y="76" fill="#0F172A" fontSize="12" fontWeight="800">Current Real-Time Posture ONLY</text>
            <text x="334" y="98" fill="#334155" fontSize="10.2" fontWeight="600">&bull; Shows live alerts, active SYN blocks &amp; current anomalies at a glance</text>
            <text x="334" y="120" fill="#0F766E" fontSize="10.2" fontWeight="800">&bull; Excludes multi-month history so wallboards never stall compiling terabytes</text>
          </g>

          {/* Branch to Step 2 & 3: Automated SIEM Reports */}
          <path id="sd-bot" className={activeStep >= 2 ? 'scene-draw-path' : ''} d="M232 178 C270 178, 270 218, 306 218" stroke="#DF6B27" strokeWidth="3" />
          <polygon points="310,218 302,212 302,224" fill="#DF6B27" />
          {activeStep >= 2 && <circle data-packet-path="#sd-bot" r="5" fill="#DF6B27" stroke="#FFFFFF" strokeWidth="1.6" />}

          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="314" y="158" width="256" height="124" rx="14" fill="#FFF7ED" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <rect x="314" y="158" width="256" height="28" rx="14" fill="#DF6B27" />
            <rect x="314" y="174" width="256" height="12" fill="#DF6B27" />
            <text x="442" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800">3. AUTOMATED SIEM REPORTS</text>
            <text x="330" y="210" fill="#9A3412" fontSize="11" fontWeight="800">Keep Queries Narrow!</text>
            <text x="330" y="232" fill="#334155" fontSize="9.8" fontWeight="600">Broadened beyond compliance.</text>
            <text x="330" y="252" fill="#334155" fontSize="9.8" fontWeight="600">TB queries spike CPU &amp; runtime.</text>
          </g>

          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="586" y="158" width="254" height="124" rx="14" fill="#FEF2F2" stroke={strokeHi(3, '#DC2626')} strokeWidth={strokeW(3)} />
            <rect x="586" y="158" width="254" height="28" rx="14" fill="#DC2626" />
            <rect x="586" y="174" width="254" height="12" fill="#DC2626" />
            <text x="713" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="800">4. UNREAD-INBOX CAVEAT</text>
            <text x="602" y="210" fill="#991B1B" fontSize="11" fontWeight="800">Ignored Reports = Zero Value!</text>
            <text x="602" y="232" fill="#334155" fontSize="9.8" fontWeight="600">Assign active SOC reviewers so</text>
            <text x="602" y="252" fill="#334155" fontSize="9.8" fontWeight="600">scheduled reports trigger action.</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.9-3: WIRESHARK 3-PANE PCAP vs. NETFLOW CONVERSATION METADATA
         ==================================================================== */}
      {concept.id === '49-pcap-wireshark-netflow' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {/* Left: Wireshark 3-Pane Window */}
          <rect x="20" y="14" width="530" height="272" rx="14" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
          <rect x="20" y="14" width="530" height="26" rx="14" fill="#162436" />
          <rect x="20" y="28" width="530" height="12" fill="#162436" />
          <text x="36" y="31" fill="#5EEAD4" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">WIRESHARK · FULL PACKET CAPTURE (.PCAP)</text>

          {/* Pane 1: Summary */}
          <g onClick={() => onSelectStep(0)} className={`cursor-pointer ${activeStep === 0 ? 'scene-pop-node' : ''}`} opacity={dim(0)}>
            <rect x="32" y="48" width="506" height="68" rx="8" fill="#EFF6FF" stroke={strokeHi(0, '#1E64B5')} strokeWidth={strokeW(0)} />
            <text x="44" y="65" fill="#1E64B5" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">1. TOP PANE: PACKET SUMMARY LIST</text>
            <text x="44" y="84" fill="#0F172A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">#149  0.18s  10.14.8.42 → 10.14.0.53  DNS  c2-drop.evil.net</text>
            <rect x="40" y="90" width="490" height="20" rx="4" fill="#1E64B5" />
            <text x="46" y="103.5" fill="#FFFFFF" fontSize="9.3" fontWeight="700" fontFamily="JetBrains Mono, monospace">#163  0.42s  10.14.8.42 → 203.0.113.99  HTTP  POST /exfil.php</text>
          </g>

          {/* Pane 2: Detail */}
          <g onClick={() => onSelectStep(1)} className={`cursor-pointer ${activeStep === 1 ? 'scene-pop-node' : ''}`} opacity={dim(1)}>
            <rect x="32" y="124" width="506" height="72" rx="8" fill="#F0FDFA" stroke={strokeHi(1, '#0E8A86')} strokeWidth={strokeW(1)} />
            <text x="44" y="141" fill="#0E8A86" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">2. MIDDLE PANE: PROTOCOL DETAIL TREE</text>
            <text x="44" y="158" fill="#0F172A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">&rsaquo; Ethernet II | IPv4 Src: 10.14.8.42 → Dst: 203.0.113.99</text>
            <text x="44" y="174" fill="#0F172A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">&rsaquo; TCP Port 80 | HTTP POST /exfil.php (Cleartext!)</text>
            <text x="44" y="189" fill="#0F766E" fontSize="9.2" fontWeight="700" fontFamily="JetBrains Mono, monospace">&rsaquo; Body: export=q4_payroll.xlsx</text>
          </g>

          {/* Pane 3: Raw Bytes */}
          <g onClick={() => onSelectStep(2)} className={`cursor-pointer ${activeStep === 2 ? 'scene-pop-node' : ''}`} opacity={dim(2)}>
            <rect x="32" y="204" width="506" height="72" rx="8" fill="#0F172A" stroke={strokeHi(2, '#DF6B27')} strokeWidth={strokeW(2)} />
            <text x="44" y="221" fill="#FDBA74" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">3. BOTTOM PANE: RAW HEX &amp; ASCII BYTES</text>
            <text x="44" y="242" fill="#6EE7B7" fontSize="9.3" fontFamily="JetBrains Mono, monospace">0000  50 4f 53 54 20 2f 65 78 66 69 6c 2e 70 68 70   POST /exfil.php</text>
            <text x="44" y="261" fill="#6EE7B7" fontSize="9.3" fontFamily="JetBrains Mono, monospace">0010  71 34 5f 70 61 79 72 6f 6c 6c 2e 78 6c 73 78   q4_payroll.xlsx</text>
          </g>

          {/* Right: Step 3 PCAP vs NetFlow Trade-off */}
          <g onClick={() => onSelectStep(3)} className={`cursor-pointer ${activeStep === 3 ? 'scene-pop-node' : ''}`} opacity={dim(3)}>
            <rect x="570" y="14" width="270" height="272" rx="14" fill="#FFFFFF" stroke={strokeHi(3, '#7D3FA0')} strokeWidth={strokeW(3)} />
            <rect x="570" y="14" width="270" height="32" rx="14" fill="#7D3FA0" />
            <rect x="570" y="32" width="270" height="14" fill="#7D3FA0" />
            <text x="705" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">4. PCAP vs. NETFLOW</text>

            <rect x="586" y="60" width="238" height="94" rx="10" fill="#F0FDFA" stroke="#0E8A86" strokeWidth="1.5" />
            <text x="705" y="81" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="800">Full PCAP (Wireshark)</text>
            <text x="598" y="102" fill="#334155" fontSize="9.8" fontWeight="600">&bull; Captures 100% payload bytes</text>
            <text x="598" y="120" fill="#334155" fontSize="9.8" fontWeight="600">&bull; Proves exact stolen files</text>
            <text x="598" y="138" fill="#DC2626" fontSize="9.5" fontWeight="800">&bull; Huge storage cost at 10 Gbps</text>

            <rect x="586" y="170" width="238" height="100" rx="10" fill="#EFF6FF" stroke="#1E64B5" strokeWidth="1.5" />
            <text x="705" y="191" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="800">NetFlow Metadata</text>
            <text x="598" y="212" fill="#334155" fontSize="9.8" fontWeight="600">&bull; Src/Dst IP, ports, proto, bytes</text>
            <text x="598" y="230" fill="#334155" fontSize="9.8" fontWeight="600">&bull; Tiny footprint across WAN</text>
            <text x="598" y="248" fill="#1E64B5" fontSize="9.5" fontWeight="800">&bull; ZERO packet payload contents!</text>
          </g>
        </svg>
      )}

      {/* ====================================================================
          4.9-4: 4 FORENSIC METADATA TYPES (PHOTO, BROWSER, OFFICE, EMAIL)
         ==================================================================== */}
      {concept.id === '49-metadata-evidence' && (
        <svg viewBox="0 0 860 300" className="w-full h-auto block select-none" fill="none">
          {[
            {
              idx: 0,
              x: 20,
              y: 18,
              color: '#7D3FA0',
              bg: '#FAF5FF',
              title: '1. MOBILE PHOTO METADATA (EXIF)',
              code: 'Camera: iPhone 15 | GPS: 37.7749N, 122.4194W',
              desc: 'Reveals smartphone model, timestamp & exact GPS capture coordinates.',
            },
            {
              idx: 1,
              x: 440,
              y: 18,
              color: '#1E64B5',
              bg: '#EFF6FF',
              title: '2. WEB BROWSER METADATA',
              code: 'OS: Win11 | Browser: Chrome 124 | IP: 203.0.113.4',
              desc: 'Web/proxy logs expose OS, browser version, referrer & client IP.',
            },
            {
              idx: 2,
              x: 20,
              y: 160,
              color: '#0E8A86',
              bg: '#F0FDFA',
              title: '3. WORD & SPREADSHEET METADATA',
              code: 'Author: J. Doe | Addr: 100 Main St | Tel: 555-0192',
              desc: 'Hidden file properties store author name, address, phone & doc title.',
            },
            {
              idx: 3,
              x: 440,
              y: 160,
              color: '#DF6B27',
              bg: '#FFF7ED',
              title: '4. EMAIL HEADER METADATA',
              code: 'Received: hops (Read Bottom-Up!) | SPF/DKIM/DMARC',
              desc: 'Traces true originating SMTP server IP & verifies domain spoofing.',
            },
          ].map((m) => (
            <g key={m.idx} onClick={() => onSelectStep(m.idx)} className={`cursor-pointer ${activeStep === m.idx ? 'scene-pop-node' : ''}`} opacity={dim(m.idx)}>
              <rect x={m.x} y={m.y} width="400" height="122" rx="14" fill="#FFFFFF" stroke={strokeHi(m.idx, m.color)} strokeWidth={strokeW(m.idx)} />
              <rect x={m.x} y={m.y} width="400" height="30" rx="14" fill={m.color} />
              <rect x={m.x} y={m.y + 16} width="400" height="14" fill={m.color} />
              <text x={m.x + 16} y={m.y + 20} fill="#FFFFFF" fontSize="10.5" fontWeight="800">{m.title}</text>
              <rect x={m.x + 16} y={m.y + 44} width="368" height="32" rx="8" fill={m.bg} stroke={m.color} strokeWidth="1.2" />
              <text x={m.x + 26} y={m.y + 64} fill={m.color} fontSize="9.4" fontWeight="800" fontFamily="JetBrains Mono, monospace">
                {m.code}
              </text>
              <text x={m.x + 18} y={m.y + 102} fill="#334155" fontSize="10.3" fontWeight="600">{m.desc}</text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};
