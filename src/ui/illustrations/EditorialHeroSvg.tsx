import type { ReactNode } from 'react';
import type { IllustrationMotifId } from '../../engine/types';

export interface EditorialHeroSvgProps {
  motif: IllustrationMotifId;
  caption?: string;
  className?: string;
}

const INK = 'currentColor';
const SECONDARY = 'var(--jm-colour-text-secondary)';
const HAIRLINE = 'var(--jm-hairline-strong)';
const ACCENT = 'var(--jm-colour-accent)';
const ACCENT_TINT = 'var(--jm-colour-accent-container)';

function ScalesOfQuorum(): ReactNode {
  return (
    <g>
      {/* Drafting baseline and compass arc */}
      <line x1="48" y1="158" x2="372" y2="158" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="20" x2="210" y2="158" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <path
        d="M 118 82 A 96 96 0 0 1 302 82"
        stroke={HAIRLINE}
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path d="M 184 30 A 28 28 0 0 1 236 30" stroke={SECONDARY} strokeWidth="1" />
      {/* Arc degree ticks */}
      <line x1="210" y1="22" x2="210" y2="29" stroke={ACCENT} strokeWidth="1.25" />
      <line x1="168" y1="30" x2="171" y2="36" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="252" y1="30" x2="249" y2="36" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="136" y1="53" x2="141" y2="57" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="284" y1="53" x2="279" y2="57" stroke={HAIRLINE} strokeWidth="1" />

      {/* Stepped pedestal and fluted column */}
      <rect x="170" y="150" width="80" height="8" stroke={INK} strokeWidth="1.5" />
      <rect x="182" y="142" width="56" height="8" stroke={INK} strokeWidth="1.25" />
      <rect x="196" y="136" width="28" height="6" stroke={INK} strokeWidth="1.25" />
      <rect x="202" y="68" width="16" height="68" stroke={INK} strokeWidth="1.5" />
      <line x1="206" y1="72" x2="206" y2="132" stroke={SECONDARY} strokeWidth="1" />
      <line x1="210" y1="72" x2="210" y2="132" stroke={SECONDARY} strokeWidth="1" />
      <line x1="214" y1="72" x2="214" y2="132" stroke={SECONDARY} strokeWidth="1" />

      {/* Column capital and fulcrum */}
      <path d="M 194 68 L 226 68 L 222 61 L 198 61 Z" stroke={INK} strokeWidth="1.25" />
      <path d="M 210 38 L 218 54 L 210 61 L 202 54 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.4" />
      <circle cx="210" cy="54" r="2.2" fill={ACCENT} />

      {/* Balance beam */}
      <line x1="106" y1="54" x2="202" y2="54" stroke={INK} strokeWidth="1.75" />
      <line x1="218" y1="54" x2="314" y2="54" stroke={INK} strokeWidth="1.75" />
      <circle cx="106" cy="54" r="3.5" stroke={INK} strokeWidth="1.25" />
      <circle cx="314" cy="54" r="3.5" stroke={INK} strokeWidth="1.25" />
      <line x1="158" y1="50" x2="158" y2="58" stroke={SECONDARY} strokeWidth="1" />
      <line x1="262" y1="50" x2="262" y2="58" stroke={SECONDARY} strokeWidth="1" />

      {/* Left suspended plate */}
      <line x1="106" y1="58" x2="78" y2="116" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="106" y1="58" x2="134" y2="116" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="106" y1="58" x2="106" y2="116" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />
      <line x1="72" y1="116" x2="140" y2="116" stroke={INK} strokeWidth="1.5" />
      <path d="M 76 116 Q 106 132 136 116" stroke={INK} strokeWidth="1.35" />
      <line x1="92" y1="126" x2="120" y2="126" stroke={SECONDARY} strokeWidth="1" />

      {/* Right suspended plate */}
      <line x1="314" y1="58" x2="286" y2="116" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="314" y1="58" x2="342" y2="116" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="314" y1="58" x2="314" y2="116" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />
      <line x1="280" y1="116" x2="348" y2="116" stroke={INK} strokeWidth="1.5" />
      <path d="M 284 116 Q 314 132 344 116" stroke={INK} strokeWidth="1.35" />
      <line x1="300" y1="126" x2="328" y2="126" stroke={SECONDARY} strokeWidth="1" />
    </g>
  );
}

function PricingPillars(): ReactNode {
  return (
    <g>
      {/* Stylobate base */}
      <line x1="48" y1="158" x2="372" y2="158" stroke={HAIRLINE} strokeWidth="1" />
      <rect x="76" y="150" width="268" height="8" stroke={INK} strokeWidth="1.5" />
      <rect x="92" y="143" width="236" height="7" stroke={INK} strokeWidth="1.25" />

      {/* Vertical drafting axes */}
      <line x1="136" y1="22" x2="136" y2="143" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="284" y1="22" x2="284" y2="143" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Left fluted column */}
      <rect x="116" y="137" width="40" height="6" stroke={INK} strokeWidth="1.25" />
      <rect x="122" y="64" width="28" height="73" stroke={INK} strokeWidth="1.5" />
      <line x1="129" y1="68" x2="129" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <line x1="136" y1="68" x2="136" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <line x1="143" y1="68" x2="143" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <path d="M 114 64 L 158 64 L 154 57 L 118 57 Z" stroke={INK} strokeWidth="1.35" />

      {/* Right fluted column */}
      <rect x="264" y="137" width="40" height="6" stroke={INK} strokeWidth="1.25" />
      <rect x="270" y="64" width="28" height="73" stroke={INK} strokeWidth="1.5" />
      <line x1="277" y1="68" x2="277" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <line x1="284" y1="68" x2="284" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <line x1="291" y1="68" x2="291" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <path d="M 262 64 L 306 64 L 302 57 L 266 57 Z" stroke={INK} strokeWidth="1.35" />

      {/* Fractured entablature (left half) */}
      <path
        d="M 94 34 L 208 34 L 202 44 L 207 50 L 201 57 L 102 57 L 102 42 L 94 42 Z"
        stroke={INK}
        strokeWidth="1.6"
      />
      <line x1="102" y1="42" x2="203" y2="42" stroke={SECONDARY} strokeWidth="1" />

      {/* Fractured entablature (right half, subtly dropped) */}
      <path
        d="M 218 37 L 326 37 L 326 45 L 318 45 L 318 57 L 211 57 L 217 50 L 212 44 Z"
        stroke={INK}
        strokeWidth="1.6"
      />
      <line x1="215" y1="45" x2="318" y2="45" stroke={SECONDARY} strokeWidth="1" />

      {/* Fracture tension bracket */}
      <line x1="196" y1="26" x2="224" y2="26" stroke={ACCENT} strokeWidth="1.25" />
      <line x1="196" y1="23" x2="196" y2="29" stroke={ACCENT} strokeWidth="1.25" />
      <line x1="224" y1="23" x2="224" y2="29" stroke={ACCENT} strokeWidth="1.25" />

      {/* Central plumb-line and tension markers */}
      <line x1="210" y1="54" x2="210" y2="118" stroke={ACCENT} strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M 210 116 L 217 126 L 210 135 L 203 126 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.4" />
      <circle cx="210" cy="126" r="1.8" fill={ACCENT} />

      {/* Inter-column tension gauge */}
      <line x1="158" y1="102" x2="262" y2="102" stroke={HAIRLINE} strokeWidth="1" />
      <path d="M 164 98 L 158 102 L 164 106" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 256 98 L 262 102 L 256 106" stroke={SECONDARY} strokeWidth="1.1" />
    </g>
  );
}

function ClearingBridge(): ReactNode {
  return (
    <g>
      {/* Horizon construction guide */}
      <line x1="36" y1="108" x2="384" y2="108" stroke={INK} strokeWidth="1.6" />
      <line x1="210" y1="26" x2="210" y2="140" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Left and right masonry embankments */}
      <path d="M 36 108 L 96 108 L 96 146 L 36 146" stroke={INK} strokeWidth="1.5" />
      <line x1="42" y1="120" x2="96" y2="120" stroke={SECONDARY} strokeWidth="1" />
      <line x1="42" y1="133" x2="96" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <line x1="66" y1="108" x2="66" y2="120" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="78" y1="120" x2="78" y2="133" stroke={HAIRLINE} strokeWidth="1" />

      <path d="M 384 108 L 324 108 L 324 146 L 384 146" stroke={INK} strokeWidth="1.5" />
      <line x1="324" y1="120" x2="378" y2="120" stroke={SECONDARY} strokeWidth="1" />
      <line x1="324" y1="133" x2="378" y2="133" stroke={SECONDARY} strokeWidth="1" />
      <line x1="354" y1="108" x2="354" y2="120" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="342" y1="120" x2="342" y2="133" stroke={HAIRLINE} strokeWidth="1" />

      {/* Twin bridge pylons */}
      <rect x="96" y="44" width="12" height="102" stroke={INK} strokeWidth="1.5" />
      <rect x="93" y="38" width="18" height="6" stroke={INK} strokeWidth="1.25" />
      <rect x="312" y="44" width="12" height="102" stroke={INK} strokeWidth="1.5" />
      <rect x="309" y="38" width="18" height="6" stroke={INK} strokeWidth="1.25" />

      {/* Suspension catenary and back-stays */}
      <path d="M 46 108 Q 76 76 102 48" stroke={SECONDARY} strokeWidth="1.2" />
      <path d="M 374 108 Q 344 76 318 48" stroke={SECONDARY} strokeWidth="1.2" />
      <path d="M 102 48 Q 210 128 318 48" stroke={INK} strokeWidth="1.5" />

      {/* Vertical suspender rods */}
      <line x1="126" y1="64" x2="126" y2="108" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="150" y1="77" x2="150" y2="108" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="174" y1="85" x2="174" y2="108" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="246" y1="85" x2="246" y2="108" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="270" y1="77" x2="270" y2="108" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="294" y1="64" x2="294" y2="108" stroke={HAIRLINE} strokeWidth="1" />

      {/* Structural arch beneath deck */}
      <path d="M 108 136 Q 210 74 312 136" stroke={INK} strokeWidth="1.6" />
      <path d="M 116 140 Q 210 84 304 140" stroke={SECONDARY} strokeWidth="1" />

      {/* Keystone focal mark */}
      <path d="M 203 94 L 217 94 L 214 108 L 206 108 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.45" />
      <circle cx="210" cy="87" r="2.2" fill={ACCENT} />

      {/* Fine water ripples */}
      <line x1="118" y1="146" x2="302" y2="146" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="138" y1="153" x2="282" y2="153" stroke={SECONDARY} strokeWidth="1" />
      <line x1="166" y1="160" x2="254" y2="160" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="192" y1="166" x2="228" y2="166" stroke={HAIRLINE} strokeWidth="1" />
    </g>
  );
}

function ShieldLattice(): ReactNode {
  return (
    <g>
      {/* Construction axes and circumcircles */}
      <line x1="88" y1="90" x2="332" y2="90" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="210" y1="18" x2="210" y2="162" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="210" cy="90" r="70" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Outer architectural bastion perimeter */}
      <path
        d="M 210 22 L 274 44 L 298 90 L 274 136 L 210 158 L 146 136 L 122 90 L 146 44 Z"
        stroke={INK}
        strokeWidth="1.65"
      />
      <path
        d="M 210 32 L 266 51 L 287 90 L 266 129 L 210 148 L 154 129 L 133 90 L 154 51 Z"
        stroke={SECONDARY}
        strokeWidth="1"
      />

      {/* Interlocking vault ribs */}
      <path d="M 146 44 Q 210 90 274 136" stroke={INK} strokeWidth="1.25" />
      <path d="M 274 44 Q 210 90 146 136" stroke={INK} strokeWidth="1.25" />
      <path d="M 146 44 Q 210 68 274 44" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 146 136 Q 210 112 274 136" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 146 44 Q 168 90 146 136" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 274 44 Q 252 90 274 136" stroke={SECONDARY} strokeWidth="1.1" />

      {/* Corner bastion nodes */}
      <circle cx="210" cy="22" r="2.5" stroke={INK} strokeWidth="1.25" />
      <circle cx="210" cy="158" r="2.5" stroke={INK} strokeWidth="1.25" />
      <circle cx="122" cy="90" r="2.5" stroke={INK} strokeWidth="1.25" />
      <circle cx="298" cy="90" r="2.5" stroke={INK} strokeWidth="1.25" />

      {/* Central octagonal lantern */}
      <path
        d="M 210 64 L 228 74 L 228 106 L 210 116 L 192 106 L 192 74 Z"
        fill={ACCENT_TINT}
        stroke={INK}
        strokeWidth="1.5"
      />
      <path d="M 210 73 L 220 90 L 210 107 L 200 90 Z" stroke={ACCENT} strokeWidth="1.4" />
      <line x1="210" y1="81" x2="210" y2="99" stroke={ACCENT} strokeWidth="1.5" />
      <circle cx="210" cy="90" r="2.2" fill={ACCENT} />
    </g>
  );
}

function SplitCompass(): ReactNode {
  return (
    <g>
      {/* Outer dashed reference ring and proportion ticks */}
      <circle cx="210" cy="96" r="72" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="210" y1="20" x2="210" y2="27" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="282" y1="96" x2="289" y2="96" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="131" y1="96" x2="138" y2="96" stroke={HAIRLINE} strokeWidth="1" />

      {/* Accent asymmetric sector fill */}
      <path
        d="M 210 96 L 236 42 A 60 60 0 0 1 268 111 Z"
        fill={ACCENT_TINT}
      />
      <path d="M 236 42 A 60 60 0 0 1 268 111" stroke={ACCENT} strokeWidth="1.75" />

      {/* Main divided circle */}
      <circle cx="210" cy="96" r="60" stroke={INK} strokeWidth="1.5" />

      {/* Asymmetric arc chords and division lines */}
      <line x1="236" y1="42" x2="236" y2="150" stroke={INK} strokeWidth="1.25" />
      <line x1="158" y1="126" x2="268" y2="111" stroke={SECONDARY} strokeWidth="1.15" />
      <line x1="210" y1="96" x2="236" y2="42" stroke={ACCENT} strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="210" cy="96" r="2.2" fill={INK} />

      {/* Drafting dividers */}
      <circle cx="196" cy="30" r="6" stroke={INK} strokeWidth="1.5" />
      <circle cx="196" cy="30" r="2" fill={ACCENT} />
      <line x1="196" y1="20" x2="196" y2="24" stroke={INK} strokeWidth="1.5" />
      <path d="M 192 35 L 156 134" stroke={INK} strokeWidth="1.6" />
      <path d="M 200 35 L 244 128" stroke={INK} strokeWidth="1.6" />
      <path d="M 176 80 A 38 38 0 0 0 220 77" stroke={SECONDARY} strokeWidth="1.1" />
      <circle cx="156" cy="134" r="2.2" fill={INK} />
      <circle cx="244" cy="128" r="2.2" fill={ACCENT} />

      {/* Bottom proportion vernier scale */}
      <line x1="124" y1="164" x2="296" y2="164" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="156" y1="159" x2="156" y2="168" stroke={INK} strokeWidth="1.2" />
      <line x1="210" y1="161" x2="210" y2="167" stroke={SECONDARY} strokeWidth="1" />
      <line x1="236" y1="159" x2="236" y2="168" stroke={ACCENT} strokeWidth="1.35" />
      <line x1="244" y1="161" x2="244" y2="167" stroke={SECONDARY} strokeWidth="1" />
    </g>
  );
}

function RunwayHorizon(): ReactNode {
  return (
    <g>
      {/* Horizon line and sky construction rays */}
      <line x1="36" y1="90" x2="384" y2="90" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="90" x2="72" y2="24" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 5" />
      <line x1="210" y1="90" x2="348" y2="24" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 5" />

      {/* Converging perspective runway */}
      <line x1="194" y1="90" x2="54" y2="162" stroke={INK} strokeWidth="1.6" />
      <line x1="226" y1="90" x2="366" y2="162" stroke={INK} strokeWidth="1.6" />
      <line x1="202" y1="90" x2="118" y2="162" stroke={SECONDARY} strokeWidth="1" />
      <line x1="218" y1="90" x2="302" y2="162" stroke={SECONDARY} strokeWidth="1" />
      <line x1="210" y1="90" x2="210" y2="162" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="4 4" />

      {/* Foreshortened transverse runway bars */}
      <line x1="178" y1="100" x2="242" y2="100" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="152" y1="114" x2="268" y2="114" stroke={SECONDARY} strokeWidth="1" />
      <line x1="118" y1="132" x2="302" y2="132" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="76" y1="153" x2="344" y2="153" stroke={INK} strokeWidth="1.25" />

      {/* Narrow horizon gate */}
      <rect x="194" y="54" width="6" height="36" stroke={INK} strokeWidth="1.5" />
      <rect x="220" y="54" width="6" height="36" stroke={INK} strokeWidth="1.5" />
      <rect x="190" y="48" width="40" height="6" stroke={INK} strokeWidth="1.5" />
      <path d="M 205 90 L 210 80 L 215 90 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.25" />

      {/* Left opposing signal beacon */}
      <line x1="112" y1="48" x2="112" y2="118" stroke={INK} strokeWidth="1.4" />
      <line x1="104" y1="118" x2="120" y2="118" stroke={INK} strokeWidth="1.4" />
      <circle cx="112" cy="44" r="5" stroke={INK} strokeWidth="1.4" />
      <circle cx="112" cy="44" r="11" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />

      {/* Right opposing signal beacon (accented) */}
      <line x1="308" y1="48" x2="308" y2="118" stroke={INK} strokeWidth="1.4" />
      <line x1="300" y1="118" x2="316" y2="118" stroke={INK} strokeWidth="1.4" />
      <circle cx="308" cy="44" r="11" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="308" cy="44" r="4.5" stroke={ACCENT} strokeWidth="1.5" />
      <circle cx="308" cy="44" r="1.8" fill={ACCENT} />
    </g>
  );
}

function AuditPrism(): ReactNode {
  return (
    <g>
      {/* Optical baseline */}
      <line x1="42" y1="144" x2="378" y2="144" stroke={HAIRLINE} strokeWidth="1" />

      {/* Incoming single beam */}
      <line x1="46" y1="94" x2="165" y2="94" stroke={INK} strokeWidth="1.65" />
      <line x1="76" y1="89" x2="76" y2="99" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="106" y1="89" x2="106" y2="99" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="136" y1="89" x2="136" y2="99" stroke={HAIRLINE} strokeWidth="1" />
      <circle cx="165" cy="94" r="2.2" fill={INK} />

      {/* Optical prism with bevelled facet */}
      <path d="M 196 34 L 254 140 L 138 140 Z" stroke={INK} strokeWidth="1.75" />
      <path d="M 196 46 L 243 133 L 196 133 Z" fill={ACCENT_TINT} />
      <path d="M 196 46 L 243 133 L 149 133 Z" stroke={SECONDARY} strokeWidth="1" />
      <line x1="196" y1="34" x2="196" y2="140" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Internal refraction fan */}
      <line x1="165" y1="94" x2="214" y2="68" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="165" y1="94" x2="223" y2="84" stroke={ACCENT} strokeWidth="1.35" />
      <line x1="165" y1="94" x2="232" y2="100" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="165" y1="94" x2="241" y2="116" stroke={SECONDARY} strokeWidth="1.1" />

      {/* Calibrated parallel outgoing rays */}
      <line x1="214" y1="68" x2="344" y2="68" stroke={INK} strokeWidth="1.2" />
      <line x1="223" y1="84" x2="344" y2="84" stroke={ACCENT} strokeWidth="1.6" />
      <line x1="232" y1="100" x2="344" y2="100" stroke={INK} strokeWidth="1.2" />
      <line x1="241" y1="116" x2="344" y2="116" stroke={SECONDARY} strokeWidth="1.15" />

      {/* Graduated measurement scale */}
      <line x1="348" y1="44" x2="348" y2="140" stroke={INK} strokeWidth="1.5" />
      <line x1="358" y1="44" x2="358" y2="140" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="344" y1="52" x2="358" y2="52" stroke={SECONDARY} strokeWidth="1" />
      <line x1="344" y1="68" x2="362" y2="68" stroke={INK} strokeWidth="1.2" />
      <line x1="344" y1="84" x2="364" y2="84" stroke={ACCENT} strokeWidth="1.5" />
      <line x1="344" y1="100" x2="362" y2="100" stroke={INK} strokeWidth="1.2" />
      <line x1="344" y1="116" x2="362" y2="116" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="344" y1="132" x2="358" y2="132" stroke={SECONDARY} strokeWidth="1" />
      <circle cx="348" cy="84" r="2.5" fill={ACCENT} />
    </g>
  );
}

function SpectrumArch(): ReactNode {
  return (
    <g>
      {/* Vertical axis */}
      <line x1="210" y1="18" x2="210" y2="162" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Concentric radio-wave arches */}
      <path d="M 114 114 A 96 96 0 0 1 306 114" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <path d="M 132 114 A 78 78 0 0 1 288 114" stroke={SECONDARY} strokeWidth="1.15" />
      <path d="M 150 114 A 60 60 0 0 1 270 114" stroke={ACCENT} strokeWidth="1.55" />
      <path d="M 168 114 A 42 42 0 0 1 252 114" stroke={INK} strokeWidth="1.35" />
      <path d="M 186 114 A 24 24 0 0 1 234 114" stroke={SECONDARY} strokeWidth="1.1" />

      {/* Harmonic axis ticks */}
      <circle cx="210" cy="54" r="2.4" fill={ACCENT} />
      <line x1="205" y1="36" x2="215" y2="36" stroke={SECONDARY} strokeWidth="1" />
      <line x1="205" y1="72" x2="215" y2="72" stroke={INK} strokeWidth="1" />

      {/* Central stage mast and focal emitter */}
      <rect x="196" y="114" width="28" height="10" fill={ACCENT_TINT} stroke={INK} strokeWidth="1.35" />
      <line x1="210" y1="98" x2="210" y2="114" stroke={INK} strokeWidth="1.5" />
      <circle cx="210" cy="96" r="3" stroke={ACCENT} strokeWidth="1.4" />

      {/* Classical amphitheatre tiers */}
      <line x1="56" y1="124" x2="364" y2="124" stroke={INK} strokeWidth="1.4" />
      <path d="M 80 124 A 130 38 0 0 0 340 124" stroke={INK} strokeWidth="1.5" />
      <path d="M 108 124 A 102 29 0 0 0 312 124" stroke={INK} strokeWidth="1.3" />
      <path d="M 138 124 A 72 20 0 0 0 282 124" stroke={SECONDARY} strokeWidth="1.15" />
      <path d="M 168 124 A 42 11 0 0 0 252 124" stroke={SECONDARY} strokeWidth="1" />

      {/* Radiating amphitheatre aisles */}
      <line x1="184" y1="132" x2="132" y2="154" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="236" y1="132" x2="288" y2="154" stroke={HAIRLINE} strokeWidth="1" />
    </g>
  );
}

function CivicForum(): ReactNode {
  return (
    <g>
      {/* Radiating deliberation arcs behind central opening */}
      <path d="M 142 98 A 68 68 0 0 1 278 98" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <path d="M 160 98 A 50 50 0 0 1 260 98" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 178 98 A 32 32 0 0 1 242 98" stroke={ACCENT} strokeWidth="1.3" />
      <circle cx="176" cy="54" r="1.8" fill={SECONDARY} />
      <circle cx="210" cy="40" r="2.2" fill={ACCENT} />
      <circle cx="244" cy="54" r="1.8" fill={SECONDARY} />

      {/* Colonnade entablature */}
      <rect x="66" y="54" width="110" height="10" stroke={INK} strokeWidth="1.5" />
      <rect x="244" y="54" width="110" height="10" stroke={INK} strokeWidth="1.5" />
      <line x1="60" y1="50" x2="180" y2="50" stroke={INK} strokeWidth="1.35" />
      <line x1="240" y1="50" x2="360" y2="50" stroke={INK} strokeWidth="1.35" />

      {/* Left colonnade (3 columns) */}
      <rect x="82" y="64" width="12" height="58" stroke={INK} strokeWidth="1.35" />
      <line x1="88" y1="68" x2="88" y2="118" stroke={SECONDARY} strokeWidth="1" />
      <rect x="116" y="64" width="12" height="58" stroke={INK} strokeWidth="1.35" />
      <line x1="122" y1="68" x2="122" y2="118" stroke={SECONDARY} strokeWidth="1" />
      <rect x="150" y="64" width="12" height="58" stroke={INK} strokeWidth="1.35" />
      <line x1="156" y1="68" x2="156" y2="118" stroke={SECONDARY} strokeWidth="1" />

      {/* Right colonnade (3 columns) */}
      <rect x="258" y="64" width="12" height="58" stroke={INK} strokeWidth="1.35" />
      <line x1="264" y1="68" x2="264" y2="118" stroke={SECONDARY} strokeWidth="1" />
      <rect x="292" y="64" width="12" height="58" stroke={INK} strokeWidth="1.35" />
      <line x1="298" y1="68" x2="298" y2="118" stroke={SECONDARY} strokeWidth="1" />
      <rect x="326" y="64" width="12" height="58" stroke={INK} strokeWidth="1.35" />
      <line x1="332" y1="68" x2="332" y2="118" stroke={SECONDARY} strokeWidth="1" />

      {/* Stepped public agora terrace */}
      <line x1="56" y1="122" x2="364" y2="122" stroke={INK} strokeWidth="1.4" />
      <line x1="48" y1="134" x2="372" y2="134" stroke={INK} strokeWidth="1.4" />
      <line x1="40" y1="146" x2="380" y2="146" stroke={SECONDARY} strokeWidth="1.25" />
      <line x1="36" y1="158" x2="384" y2="158" stroke={HAIRLINE} strokeWidth="1" />

      {/* Central rostrum */}
      <rect x="184" y="106" width="52" height="28" fill={ACCENT_TINT} stroke={INK} strokeWidth="1.5" />
      <rect x="176" y="134" width="68" height="12" stroke={INK} strokeWidth="1.4" />
      <path d="M 202 106 L 210 95 L 218 106 Z" stroke={ACCENT} strokeWidth="1.4" />
      <circle cx="210" cy="95" r="2.2" fill={ACCENT} />
    </g>
  );
}

function FrontierLoom(): ReactNode {
  return (
    <g>
      {/* Precision jacquard/compute frame */}
      <rect x="78" y="26" width="264" height="128" stroke={INK} strokeWidth="1.6" />
      <line x1="78" y1="38" x2="342" y2="38" stroke={INK} strokeWidth="1.25" />
      <line x1="78" y1="142" x2="342" y2="142" stroke={INK} strokeWidth="1.25" />
      <line x1="92" y1="26" x2="92" y2="154" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="328" y1="26" x2="328" y2="154" stroke={SECONDARY} strokeWidth="1.1" />

      {/* Warp grid lines */}
      <line x1="122" y1="38" x2="122" y2="142" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="151" y1="38" x2="151" y2="142" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="180" y1="38" x2="180" y2="142" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="26" x2="210" y2="154" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="240" y1="38" x2="240" y2="142" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="269" y1="38" x2="269" y2="142" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="298" y1="38" x2="298" y2="142" stroke={HAIRLINE} strokeWidth="1" />

      {/* Weft guide lines */}
      <line x1="92" y1="64" x2="328" y2="64" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 4" />
      <line x1="92" y1="116" x2="328" y2="116" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 4" />

      {/* Horizon datum line */}
      <line x1="60" y1="90" x2="360" y2="90" stroke={SECONDARY} strokeWidth="1.15" />

      {/* Woven meridian curves */}
      <path d="M 92 52 C 150 52, 162 128, 210 90 C 258 52, 270 128, 328 128" stroke={INK} strokeWidth="1.5" />
      <path d="M 92 128 C 150 128, 162 52, 210 90 C 258 128, 270 52, 328 52" stroke={INK} strokeWidth="1.5" />
      <path d="M 92 90 Q 151 56 210 90 T 328 90" stroke={SECONDARY} strokeWidth="1.15" />

      {/* Horizon keystone */}
      <path d="M 210 74 L 226 90 L 210 106 L 194 90 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.5" />
      <circle cx="210" cy="90" r="2.6" fill={ACCENT} />

      {/* Shuttle anchor ticks */}
      <circle cx="92" cy="90" r="2.2" fill={ACCENT} />
      <circle cx="328" cy="90" r="2.2" fill={ACCENT} />
    </g>
  );
}

const MOTIF_RENDERERS: Record<IllustrationMotifId, () => ReactNode> = {
  'scales-of-quorum': ScalesOfQuorum,
  'pricing-pillars': PricingPillars,
  'clearing-bridge': ClearingBridge,
  'shield-lattice': ShieldLattice,
  'split-compass': SplitCompass,
  'runway-horizon': RunwayHorizon,
  'audit-prism': AuditPrism,
  'spectrum-arch': SpectrumArch,
  'civic-forum': CivicForum,
  'frontier-loom': FrontierLoom,
};

export function EditorialHeroSvg({ motif, caption, className }: EditorialHeroSvgProps) {
  const renderMotif = MOTIF_RENDERERS[motif];

  if (!caption) {
    const svgClass = ['jm-editorial-hero__svg', className].filter(Boolean).join(' ');
    return (
      <svg
        className={svgClass}
        viewBox="0 0 420 180"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {renderMotif()}
      </svg>
    );
  }

  const figureClass = ['jm-editorial-hero__figure', className].filter(Boolean).join(' ');

  return (
    <figure className={figureClass}>
      <svg
        className="jm-editorial-hero__svg"
        viewBox="0 0 420 180"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        role="img"
        aria-label={caption}
      >
        {renderMotif()}
      </svg>
      <figcaption className="jm-editorial-hero__caption">{caption}</figcaption>
    </figure>
  );
}
