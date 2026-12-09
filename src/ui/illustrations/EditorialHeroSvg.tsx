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

function CarbonBorder(): ReactNode {
  return (
    <g>
      {/* Drafting baseline and central axis */}
      <line x1="38" y1="158" x2="382" y2="158" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="18" x2="210" y2="158" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Twin flanking industrial flues */}
      <path d="M 74 150 L 80 42 L 94 42 L 100 150 Z" stroke={INK} strokeWidth="1.45" />
      <line x1="77" y1="64" x2="97" y2="64" stroke={SECONDARY} strokeWidth="1" />
      <line x1="76" y1="98" x2="98" y2="98" stroke={SECONDARY} strokeWidth="1" />
      <line x1="78" y1="42" x2="96" y2="42" stroke={INK} strokeWidth="1.6" />
      <path d="M 87 38 Q 92 26 106 24" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />

      <path d="M 320 150 L 326 42 L 340 42 L 346 150 Z" stroke={INK} strokeWidth="1.45" />
      <line x1="323" y1="64" x2="343" y2="64" stroke={SECONDARY} strokeWidth="1" />
      <line x1="322" y1="98" x2="344" y2="98" stroke={SECONDARY} strokeWidth="1" />
      <line x1="324" y1="42" x2="342" y2="42" stroke={INK} strokeWidth="1.6" />
      <path d="M 333 38 Q 328 26 314 24" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />

      {/* Neoclassical customs arch stylobate and piers */}
      <rect x="64" y="150" width="292" height="8" stroke={INK} strokeWidth="1.4" />
      <rect x="116" y="48" width="38" height="102" stroke={INK} strokeWidth="1.5" />
      <rect x="266" y="48" width="38" height="102" stroke={INK} strokeWidth="1.5" />
      <line x1="116" y1="96" x2="154" y2="96" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="266" y1="96" x2="304" y2="96" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="126" y1="54" x2="126" y2="146" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="144" y1="54" x2="144" y2="146" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="276" y1="54" x2="276" y2="146" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="294" y1="54" x2="294" y2="146" stroke={HAIRLINE} strokeWidth="1" />

      {/* Arch entablature and archivolt */}
      <rect x="108" y="36" width="204" height="12" stroke={INK} strokeWidth="1.55" />
      <line x1="104" y1="32" x2="316" y2="32" stroke={INK} strokeWidth="1.35" />
      <path d="M 154 96 A 56 56 0 0 1 266 96" stroke={INK} strokeWidth="1.6" />
      <path d="M 162 96 A 48 48 0 0 1 258 96" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 204 38 L 216 38 L 213 48 L 207 48 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.25" />

      {/* Calibrated balance beam across threshold */}
      <line x1="148" y1="114" x2="272" y2="114" stroke={ACCENT} strokeWidth="1.65" />
      <line x1="170" y1="110" x2="170" y2="118" stroke={SECONDARY} strokeWidth="1" />
      <line x1="190" y1="111" x2="190" y2="117" stroke={SECONDARY} strokeWidth="1" />
      <line x1="230" y1="111" x2="230" y2="117" stroke={SECONDARY} strokeWidth="1" />
      <line x1="250" y1="110" x2="250" y2="118" stroke={SECONDARY} strokeWidth="1" />

      {/* Fulcrum and suspended threshold weights */}
      <path d="M 210 104 L 218 114 L 210 124 L 202 114 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.45" />
      <circle cx="210" cy="114" r="2.2" fill={ACCENT} />
      <line x1="168" y1="114" x2="168" y2="136" stroke={INK} strokeWidth="1.15" />
      <path d="M 160 136 L 176 136 L 173 142 L 163 142 Z" stroke={INK} strokeWidth="1.25" />
      <line x1="252" y1="114" x2="252" y2="136" stroke={INK} strokeWidth="1.15" />
      <path d="M 244 136 L 260 136 L 257 142 L 247 142 Z" stroke={INK} strokeWidth="1.25" />
    </g>
  );
}

function GridPylons(): ReactNode {
  return (
    <g>
      {/* Ground datum and vertical axis */}
      <line x1="36" y1="156" x2="384" y2="156" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="22" x2="210" y2="156" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Left transmission pylon */}
      <path d="M 78 156 L 104 28 L 130 156" stroke={INK} strokeWidth="1.6" />
      <line x1="84" y1="128" x2="124" y2="128" stroke={INK} strokeWidth="1.25" />
      <line x1="91" y1="96" x2="117" y2="96" stroke={INK} strokeWidth="1.25" />
      <line x1="97" y1="64" x2="111" y2="64" stroke={INK} strokeWidth="1.25" />
      {/* Left pylon lattice bracing */}
      <line x1="84" y1="128" x2="130" y2="156" stroke={SECONDARY} strokeWidth="1" />
      <line x1="124" y1="128" x2="78" y2="156" stroke={SECONDARY} strokeWidth="1" />
      <line x1="91" y1="96" x2="124" y2="128" stroke={SECONDARY} strokeWidth="1" />
      <line x1="117" y1="96" x2="84" y2="128" stroke={SECONDARY} strokeWidth="1" />
      <line x1="97" y1="64" x2="117" y2="96" stroke={SECONDARY} strokeWidth="1" />
      <line x1="111" y1="64" x2="91" y2="96" stroke={SECONDARY} strokeWidth="1" />
      {/* Left cross-arms */}
      <path d="M 72 56 L 136 56 L 111 64 L 97 64 Z" stroke={INK} strokeWidth="1.35" />
      <path d="M 64 86 L 144 86 L 117 96 L 91 96 Z" stroke={INK} strokeWidth="1.35" />

      {/* Right transmission pylon */}
      <path d="M 290 156 L 316 28 L 342 156" stroke={INK} strokeWidth="1.6" />
      <line x1="296" y1="128" x2="336" y2="128" stroke={INK} strokeWidth="1.25" />
      <line x1="303" y1="96" x2="329" y2="96" stroke={INK} strokeWidth="1.25" />
      <line x1="309" y1="64" x2="323" y2="64" stroke={INK} strokeWidth="1.25" />
      {/* Right pylon lattice bracing */}
      <line x1="296" y1="128" x2="342" y2="156" stroke={SECONDARY} strokeWidth="1" />
      <line x1="336" y1="128" x2="290" y2="156" stroke={SECONDARY} strokeWidth="1" />
      <line x1="303" y1="96" x2="336" y2="128" stroke={SECONDARY} strokeWidth="1" />
      <line x1="329" y1="96" x2="296" y2="128" stroke={SECONDARY} strokeWidth="1" />
      <line x1="309" y1="64" x2="329" y2="96" stroke={SECONDARY} strokeWidth="1" />
      <line x1="323" y1="64" x2="303" y2="96" stroke={SECONDARY} strokeWidth="1" />
      {/* Right cross-arms */}
      <path d="M 284 56 L 348 56 L 323 64 L 309 64 Z" stroke={INK} strokeWidth="1.35" />
      <path d="M 276 86 L 356 86 L 329 96 L 303 96 Z" stroke={INK} strokeWidth="1.35" />

      {/* Outer feeder lines */}
      <path d="M 38 66 Q 56 64 72 56" stroke={HAIRLINE} strokeWidth="1" />
      <path d="M 38 98 Q 52 94 64 86" stroke={HAIRLINE} strokeWidth="1" />
      <path d="M 382 66 Q 364 64 348 56" stroke={HAIRLINE} strokeWidth="1" />
      <path d="M 382 98 Q 368 94 356 86" stroke={HAIRLINE} strokeWidth="1" />

      {/* Catenary conductor arcs */}
      <path d="M 104 28 Q 210 66 316 28" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 3" />
      <path d="M 136 56 Q 210 108 284 56" stroke={INK} strokeWidth="1.45" />
      <path d="M 144 86 Q 210 134 276 86" stroke={SECONDARY} strokeWidth="1.25" />

      {/* Central insulator keystone */}
      <line x1="210" y1="66" x2="210" y2="118" stroke={ACCENT} strokeWidth="1.3" />
      <path d="M 210 74 L 224 90 L 210 106 L 196 90 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.5" />
      <line x1="201" y1="86" x2="219" y2="86" stroke={ACCENT} strokeWidth="1" />
      <line x1="201" y1="94" x2="219" y2="94" stroke={ACCENT} strokeWidth="1" />
      <circle cx="210" cy="90" r="2.4" fill={ACCENT} />
    </g>
  );
}

function VaccineVault(): ReactNode {
  return (
    <g>
      {/* Baseline and cold-chain thermal rings */}
      <line x1="40" y1="158" x2="380" y2="158" stroke={HAIRLINE} strokeWidth="1" />
      <path d="M 96 150 A 114 114 0 0 1 324 150" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <path d="M 118 150 A 92 92 0 0 1 302 150" stroke={SECONDARY} strokeWidth="1" strokeDasharray="2 4" />

      {/* Radiating cold-chain meridian lines */}
      <line x1="210" y1="116" x2="88" y2="62" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="116" x2="332" y2="62" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="116" x2="72" y2="116" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 3" />
      <line x1="210" y1="116" x2="348" y2="116" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="88" cy="62" r="2" stroke={SECONDARY} strokeWidth="1.1" />
      <circle cx="332" cy="62" r="2" stroke={SECONDARY} strokeWidth="1.1" />

      {/* Stepped rotunda plinth */}
      <rect x="122" y="150" width="176" height="8" stroke={INK} strokeWidth="1.5" />
      <rect x="134" y="143" width="152" height="7" stroke={INK} strokeWidth="1.25" />

      {/* Civic apothecary rotunda drum and columns */}
      <rect x="142" y="96" width="136" height="47" stroke={INK} strokeWidth="1.5" />
      <line x1="136" y1="96" x2="284" y2="96" stroke={INK} strokeWidth="1.6" />
      <line x1="156" y1="96" x2="156" y2="143" stroke={SECONDARY} strokeWidth="1.15" />
      <line x1="176" y1="96" x2="176" y2="143" stroke={SECONDARY} strokeWidth="1.15" />
      <line x1="244" y1="96" x2="244" y2="143" stroke={SECONDARY} strokeWidth="1.15" />
      <line x1="264" y1="96" x2="264" y2="143" stroke={SECONDARY} strokeWidth="1.15" />

      {/* Hemispherical dome and meridian ribs */}
      <path d="M 146 96 A 64 64 0 0 1 274 96" stroke={INK} strokeWidth="1.65" />
      <path d="M 170 96 A 42 64 0 0 1 210 32" stroke={SECONDARY} strokeWidth="1.05" />
      <path d="M 250 96 A 42 64 0 0 0 210 32" stroke={SECONDARY} strokeWidth="1.05" />
      <line x1="210" y1="22" x2="210" y2="96" stroke={HAIRLINE} strokeWidth="1" />

      {/* Oculus lantern */}
      <rect x="198" y="25" width="24" height="7" stroke={INK} strokeWidth="1.3" />
      <line x1="210" y1="18" x2="210" y2="25" stroke={ACCENT} strokeWidth="1.4" />
      <circle cx="210" cy="18" r="2" fill={ACCENT} />

      {/* Vault chamber portal and accent cold-chain core */}
      <path d="M 192 143 L 192 112 A 18 18 0 0 1 228 112 L 228 143" stroke={INK} strokeWidth="1.4" />
      <path
        d="M 210 104 L 221 110 L 221 124 L 210 130 L 199 124 L 199 110 Z"
        fill={ACCENT_TINT}
        stroke={ACCENT}
        strokeWidth="1.45"
      />
      <line x1="210" y1="110" x2="210" y2="124" stroke={ACCENT} strokeWidth="1.35" />
      <line x1="203" y1="117" x2="217" y2="117" stroke={ACCENT} strokeWidth="1.35" />
      <circle cx="210" cy="117" r="2.2" fill={ACCENT} />
    </g>
  );
}

function SovereignLedger(): ReactNode {
  return (
    <g>
      {/* Stylobate base */}
      <line x1="42" y1="158" x2="378" y2="158" stroke={HAIRLINE} strokeWidth="1" />
      <rect x="74" y="150" width="272" height="8" stroke={INK} strokeWidth="1.5" />
      <rect x="88" y="143" width="244" height="7" stroke={INK} strokeWidth="1.25" />

      {/* Classical treasury pediment */}
      <path d="M 76 56 L 210 22 L 344 56 Z" stroke={INK} strokeWidth="1.65" />
      <path d="M 104 52 L 210 28 L 316 52 Z" stroke={SECONDARY} strokeWidth="1.1" />
      <circle cx="210" cy="43" r="6" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.3" />
      <circle cx="210" cy="43" r="1.8" fill={ACCENT} />
      <rect x="86" y="56" width="248" height="9" stroke={INK} strokeWidth="1.4" />

      {/* Left ledger columns */}
      <rect x="102" y="65" width="18" height="78" stroke={INK} strokeWidth="1.45" />
      <line x1="108" y1="69" x2="108" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <line x1="114" y1="69" x2="114" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <rect x="144" y="65" width="18" height="78" stroke={INK} strokeWidth="1.45" />
      <line x1="150" y1="69" x2="150" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <line x1="156" y1="69" x2="156" y2="139" stroke={SECONDARY} strokeWidth="1" />

      {/* Right ledger columns */}
      <rect x="258" y="65" width="18" height="78" stroke={INK} strokeWidth="1.45" />
      <line x1="264" y1="69" x2="264" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <line x1="270" y1="69" x2="270" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <rect x="300" y="65" width="18" height="78" stroke={INK} strokeWidth="1.45" />
      <line x1="306" y1="69" x2="306" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <line x1="312" y1="69" x2="312" y2="139" stroke={SECONDARY} strokeWidth="1" />

      {/* Split central ledger gutter */}
      <line x1="210" y1="65" x2="210" y2="143" stroke={INK} strokeWidth="1.25" strokeDasharray="3 3" />
      <line x1="176" y1="78" x2="202" y2="78" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="176" y1="90" x2="202" y2="90" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="176" y1="126" x2="202" y2="126" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="218" y1="78" x2="244" y2="78" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="218" y1="90" x2="244" y2="90" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="218" y1="126" x2="244" y2="126" stroke={HAIRLINE} strokeWidth="1" />

      {/* Proportion rule across the split */}
      <rect x="172" y="102" width="76" height="12" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.45" />
      <line x1="184" y1="102" x2="184" y2="108" stroke={ACCENT} strokeWidth="1" />
      <line x1="197" y1="102" x2="197" y2="107" stroke={ACCENT} strokeWidth="1" />
      <line x1="210" y1="102" x2="210" y2="114" stroke={ACCENT} strokeWidth="1.4" />
      <line x1="223" y1="102" x2="223" y2="107" stroke={ACCENT} strokeWidth="1" />
      <line x1="236" y1="102" x2="236" y2="108" stroke={ACCENT} strokeWidth="1" />
      <circle cx="210" cy="108" r="2.2" fill={ACCENT} />
    </g>
  );
}

function MaritimeStrait(): ReactNode {
  return (
    <g>
      {/* Nautical chart frame lines */}
      <line x1="38" y1="26" x2="382" y2="26" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="38" y1="154" x2="382" y2="154" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="38" y1="90" x2="382" y2="90" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 5" />

      {/* Left coastal headland and bathymetric contours */}
      <path d="M 38 36 L 122 36 Q 152 62 162 90 Q 152 118 118 144 L 38 144" stroke={INK} strokeWidth="1.65" />
      <path d="M 38 50 L 106 50 Q 134 70 144 90 Q 134 110 104 130 L 38 130" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 134 36 Q 166 64 176 90 Q 166 116 132 144" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />
      <line x1="56" y1="74" x2="118" y2="74" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="56" y1="106" x2="114" y2="106" stroke={HAIRLINE} strokeWidth="1" />

      {/* Right coastal headland and bathymetric contours */}
      <path d="M 382 36 L 298 36 Q 268 62 258 90 Q 268 118 302 144 L 382 144" stroke={INK} strokeWidth="1.65" />
      <path d="M 382 50 L 314 50 Q 286 70 276 90 Q 286 110 316 130 L 382 130" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 286 36 Q 254 64 244 90 Q 254 116 288 144" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />
      <line x1="302" y1="74" x2="364" y2="74" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="306" y1="106" x2="364" y2="106" stroke={HAIRLINE} strokeWidth="1" />

      {/* Shipping corridor transit vectors */}
      <path d="M 196 154 C 196 124, 200 112, 200 90 C 200 68, 196 56, 196 26" stroke={SECONDARY} strokeWidth="1.25" />
      <path d="M 224 26 C 224 56, 220 68, 220 90 C 220 112, 224 124, 224 154" stroke={ACCENT} strokeWidth="1.45" />
      <path d="M 192 36 L 196 28 L 200 36" stroke={SECONDARY} strokeWidth="1.2" />
      <path d="M 220 144 L 224 152 L 228 144" stroke={ACCENT} strokeWidth="1.35" />

      {/* Central compass rose */}
      <circle cx="210" cy="90" r="26" stroke={INK} strokeWidth="1.35" />
      <circle cx="210" cy="90" r="18" fill={ACCENT_TINT} stroke={HAIRLINE} strokeWidth="1" />
      <path d="M 210 56 L 215 85 L 244 90 L 215 95 L 210 124 L 205 95 L 176 90 L 205 85 Z" stroke={INK} strokeWidth="1.25" />
      <path d="M 210 62 L 214 90 L 210 90 Z" fill={ACCENT} />
      <circle cx="210" cy="90" r="2.6" fill={ACCENT} />
    </g>
  );
}

function AnchorPendulum(): ReactNode {
  return (
    <g>
      {/* Stepped central bank plinth */}
      <line x1="42" y1="158" x2="378" y2="158" stroke={HAIRLINE} strokeWidth="1" />
      <rect x="74" y="150" width="272" height="8" stroke={INK} strokeWidth="1.5" />
      <rect x="86" y="143" width="248" height="7" stroke={INK} strokeWidth="1.25" />

      {/* Portico entablature and cornice */}
      <rect x="76" y="34" width="268" height="12" stroke={INK} strokeWidth="1.55" />
      <line x1="70" y1="29" x2="350" y2="29" stroke={INK} strokeWidth="1.35" />

      {/* Framing portico columns */}
      <rect x="92" y="46" width="14" height="97" stroke={INK} strokeWidth="1.4" />
      <line x1="99" y1="50" x2="99" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <rect x="122" y="46" width="14" height="97" stroke={INK} strokeWidth="1.4" />
      <line x1="129" y1="50" x2="129" y2="139" stroke={SECONDARY} strokeWidth="1" />

      <rect x="284" y="46" width="14" height="97" stroke={INK} strokeWidth="1.4" />
      <line x1="291" y1="50" x2="291" y2="139" stroke={SECONDARY} strokeWidth="1" />
      <rect x="314" y="46" width="14" height="97" stroke={INK} strokeWidth="1.4" />
      <line x1="321" y1="50" x2="321" y2="139" stroke={SECONDARY} strokeWidth="1" />

      {/* Suspension pivot and ghosted swing positions */}
      <circle cx="210" cy="46" r="4" fill={ACCENT_TINT} stroke={INK} strokeWidth="1.4" />
      <line x1="210" y1="50" x2="174" y2="118" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="210" y1="50" x2="246" y2="118" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Suspended pendulum rod and plumb bob */}
      <line x1="210" y1="50" x2="210" y2="112" stroke={INK} strokeWidth="1.65" />
      <path d="M 210 108 L 220 119 L 210 130 L 200 119 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.5" />
      <circle cx="210" cy="119" r="2.4" fill={ACCENT} />

      {/* Pendulum stability arc and calibrated ticks */}
      <path d="M 150 108 A 84 84 0 0 0 270 108" stroke={SECONDARY} strokeWidth="1.25" />
      <line x1="158" y1="114" x2="154" y2="119" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="176" y1="125" x2="173" y2="131" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="193" y1="131" x2="192" y2="137" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="210" y1="132" x2="210" y2="140" stroke={ACCENT} strokeWidth="1.5" />
      <line x1="227" y1="131" x2="228" y2="137" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="244" y1="125" x2="247" y2="131" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="262" y1="114" x2="266" y2="119" stroke={HAIRLINE} strokeWidth="1" />
    </g>
  );
}

function OffshoreTurbines(): ReactNode {
  return (
    <g>
      {/* Calm horizon and water lines */}
      <line x1="36" y1="126" x2="384" y2="126" stroke={INK} strokeWidth="1.45" />
      <line x1="56" y1="135" x2="364" y2="135" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="88" y1="144" x2="332" y2="144" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="128" y1="153" x2="292" y2="153" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="172" y1="161" x2="248" y2="161" stroke={HAIRLINE} strokeWidth="1" />

      {/* Left offshore turbine */}
      <line x1="112" y1="126" x2="112" y2="70" stroke={INK} strokeWidth="1.45" />
      <line x1="104" y1="126" x2="120" y2="126" stroke={INK} strokeWidth="1.8" />
      <circle cx="112" cy="70" r="32" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="112" y1="70" x2="112" y2="40" stroke={INK} strokeWidth="1.35" />
      <line x1="112" y1="70" x2="138" y2="85" stroke={INK} strokeWidth="1.35" />
      <line x1="112" y1="70" x2="86" y2="85" stroke={INK} strokeWidth="1.35" />
      <circle cx="112" cy="70" r="3" stroke={INK} strokeWidth="1.35" />

      {/* Centre hero offshore turbine */}
      <line x1="210" y1="126" x2="210" y2="60" stroke={INK} strokeWidth="1.7" />
      <rect x="202" y="120" width="16" height="6" stroke={INK} strokeWidth="1.35" />
      <circle cx="210" cy="60" r="42" stroke={SECONDARY} strokeWidth="1" strokeDasharray="3 4" />
      <path d="M 178 32 A 42 42 0 0 1 252 60" stroke={ACCENT} strokeWidth="1.5" />
      <line x1="210" y1="60" x2="210" y2="20" stroke={INK} strokeWidth="1.55" />
      <line x1="210" y1="60" x2="245" y2="80" stroke={INK} strokeWidth="1.55" />
      <line x1="210" y1="60" x2="175" y2="80" stroke={INK} strokeWidth="1.55" />
      <circle cx="210" cy="60" r="6" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.45" />
      <circle cx="210" cy="60" r="2.2" fill={ACCENT} />

      {/* Right offshore turbine */}
      <line x1="308" y1="126" x2="308" y2="74" stroke={INK} strokeWidth="1.45" />
      <line x1="300" y1="126" x2="316" y2="126" stroke={INK} strokeWidth="1.8" />
      <circle cx="308" cy="74" r="28" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="308" y1="74" x2="308" y2="48" stroke={INK} strokeWidth="1.35" />
      <line x1="308" y1="74" x2="331" y2="87" stroke={INK} strokeWidth="1.35" />
      <line x1="308" y1="74" x2="285" y2="87" stroke={INK} strokeWidth="1.35" />
      <circle cx="308" cy="74" r="3" stroke={INK} strokeWidth="1.35" />
    </g>
  );
}

function TalentAtelier(): ReactNode {
  return (
    <g>
      {/* Studio baseline and vertical axis */}
      <line x1="42" y1="156" x2="378" y2="156" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="210" y1="18" x2="210" y2="156" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Twin drafted studio arches */}
      <path d="M 88 156 L 88 86 A 61 61 0 0 1 210 86 L 210 156" stroke={INK} strokeWidth="1.6" />
      <path d="M 98 156 L 98 86 A 51 51 0 0 1 200 86 L 200 156" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 210 156 L 210 86 A 61 61 0 0 1 332 86 L 332 156" stroke={INK} strokeWidth="1.6" />
      <path d="M 220 156 L 220 86 A 51 51 0 0 1 322 86 L 322 156" stroke={SECONDARY} strokeWidth="1.1" />

      {/* Arch springline datum */}
      <line x1="76" y1="86" x2="344" y2="86" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />

      {/* Intersecting compass orbits */}
      <circle cx="166" cy="96" r="54" stroke={SECONDARY} strokeWidth="1.2" />
      <circle cx="254" cy="96" r="54" stroke={SECONDARY} strokeWidth="1.2" />
      <circle cx="166" cy="96" r="40" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="254" cy="96" r="40" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="166" cy="96" r="2.2" fill={INK} />
      <circle cx="254" cy="96" r="2.2" fill={INK} />

      {/* Shared keystone at the arch and orbit confluence */}
      <path
        d="M 210 72 L 224 96 L 210 120 L 196 96 Z"
        fill={ACCENT_TINT}
        stroke={ACCENT}
        strokeWidth="1.5"
      />
      <line x1="201" y1="96" x2="219" y2="96" stroke={ACCENT} strokeWidth="1.2" />
      <circle cx="210" cy="96" r="2.5" fill={ACCENT} />

      {/* Crown registration ticks */}
      <line x1="149" y1="20" x2="149" y2="28" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="271" y1="20" x2="271" y2="28" stroke={SECONDARY} strokeWidth="1.1" />
    </g>
  );
}

function ProtocolRings(): ReactNode {
  return (
    <g>
      {/* Cardinal construction axes */}
      <line x1="88" y1="90" x2="332" y2="90" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="210" y1="16" x2="210" y2="164" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Concentric meridian rings */}
      <circle cx="210" cy="90" r="70" stroke={INK} strokeWidth="1.4" />
      <circle cx="210" cy="90" r="56" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="210" cy="90" r="42" stroke={SECONDARY} strokeWidth="1.2" />

      {/* Degree ticks on outer ring */}
      <line x1="210" y1="16" x2="210" y2="24" stroke={INK} strokeWidth="1.25" />
      <line x1="210" y1="156" x2="210" y2="164" stroke={INK} strokeWidth="1.25" />
      <line x1="136" y1="90" x2="144" y2="90" stroke={INK} strokeWidth="1.25" />
      <line x1="276" y1="90" x2="284" y2="90" stroke={INK} strokeWidth="1.25" />

      {/* Interlocking tilted astrolabe rings */}
      <ellipse cx="210" cy="90" rx="68" ry="24" stroke={INK} strokeWidth="1.4" transform="rotate(30 210 90)" />
      <ellipse cx="210" cy="90" rx="68" ry="24" stroke={INK} strokeWidth="1.4" transform="rotate(-30 210 90)" />
      <ellipse cx="210" cy="90" rx="66" ry="18" stroke={SECONDARY} strokeWidth="1.1" />

      {/* Orbital node beads */}
      <circle cx="151" cy="56" r="2.4" fill={INK} />
      <circle cx="269" cy="56" r="2.4" fill={INK} />
      <circle cx="151" cy="124" r="2.4" fill={INK} />
      <circle cx="269" cy="124" r="2.4" fill={INK} />

      {/* Central open geometric node */}
      <path
        d="M 210 72 L 226 81 L 226 99 L 210 108 L 194 99 L 194 81 Z"
        fill={ACCENT_TINT}
        stroke={ACCENT}
        strokeWidth="1.55"
      />
      <circle cx="210" cy="90" r="7" stroke={ACCENT} strokeWidth="1.5" />
    </g>
  );
}

function ComputeCluster(): ReactNode {
  return (
    <g>
      {/* Isometric floor datum */}
      <line x1="44" y1="152" x2="376" y2="152" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="64" y1="160" x2="356" y2="160" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Five isometric server monoliths in colonnade */}
      {[88, 149, 210, 271, 332].map((cx, idx) => {
        const isCenter = idx === 2;
        const topY = isCenter ? 32 : idx === 1 || idx === 3 ? 42 : 52;
        return (
          <g key={cx}>
            {/* Isometric top cap */}
            <path
              d={`M ${cx} ${topY} L ${cx + 18} ${topY + 9} L ${cx} ${topY + 18} L ${cx - 18} ${topY + 9} Z`}
              fill={isCenter ? ACCENT_TINT : 'none'}
              stroke={isCenter ? ACCENT : INK}
              strokeWidth="1.4"
            />
            {/* Left front face */}
            <path
              d={`M ${cx - 18} ${topY + 9} L ${cx} ${topY + 18} L ${cx} 152 L ${cx - 18} 143 Z`}
              stroke={INK}
              strokeWidth="1.45"
            />
            {/* Right side bevel face */}
            <path
              d={`M ${cx} ${topY + 18} L ${cx + 18} ${topY + 9} L ${cx + 18} 143 L ${cx} 152 Z`}
              stroke={SECONDARY}
              strokeWidth="1.25"
            />
            {/* Rack louver ticks */}
            <line x1={cx - 13} y1={topY + 34} x2={cx - 4} y2={topY + 38} stroke={HAIRLINE} strokeWidth="1" />
            <line x1={cx - 13} y1={topY + 48} x2={cx - 4} y2={topY + 52} stroke={HAIRLINE} strokeWidth="1" />
            <line x1={cx - 13} y1={topY + 62} x2={cx - 4} y2={topY + 66} stroke={HAIRLINE} strokeWidth="1" />
            <line x1={cx - 13} y1="126" x2={cx - 4} y2="130" stroke={SECONDARY} strokeWidth="1" />
          </g>
        );
      })}

      {/* Shared verification beam across the colonnade */}
      <line x1="56" y1="86" x2="364" y2="86" stroke={ACCENT} strokeWidth="1.65" />
      <line x1="56" y1="92" x2="364" y2="92" stroke={ACCENT} strokeWidth="1" strokeDasharray="3 3" />

      {/* Verification nodes at each monolith */}
      {[88, 149, 271, 332].map((cx) => (
        <circle key={`node-${cx}`} cx={cx} cy="86" r="3" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.35" />
      ))}
      <path d="M 210 78 L 218 86 L 210 94 L 202 86 Z" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.5" />
      <circle cx="210" cy="86" r="2.2" fill={ACCENT} />
    </g>
  );
}

function WaferLattice(): ReactNode {
  return (
    <g>
      {/* Lithographic registration crosshairs */}
      <line x1="92" y1="90" x2="328" y2="90" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="210" y1="16" x2="210" y2="164" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Precision circular silicon wafer with orientation flat */}
      <path d="M 186 151.5 A 66 66 0 1 1 234 151.5 L 186 151.5 Z" stroke={INK} strokeWidth="1.65" />
      <circle cx="210" cy="90" r="59" stroke={SECONDARY} strokeWidth="1" />

      {/* Lithographic reticle grid inscribed within wafer */}
      <line x1="168" y1="48" x2="168" y2="132" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="189" y1="36" x2="189" y2="144" stroke={SECONDARY} strokeWidth="1" />
      <line x1="231" y1="36" x2="231" y2="144" stroke={SECONDARY} strokeWidth="1" />
      <line x1="252" y1="48" x2="252" y2="132" stroke={HAIRLINE} strokeWidth="1" />

      <line x1="168" y1="48" x2="252" y2="48" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="156" y1="69" x2="264" y2="69" stroke={SECONDARY} strokeWidth="1" />
      <line x1="156" y1="111" x2="264" y2="111" stroke={SECONDARY} strokeWidth="1" />
      <line x1="168" y1="132" x2="252" y2="132" stroke={HAIRLINE} strokeWidth="1" />

      {/* Focal die highlight and corner registration brackets */}
      <rect x="189" y="69" width="42" height="42" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.55" />
      <line x1="196" y1="83" x2="224" y2="83" stroke={ACCENT} strokeWidth="1" />
      <line x1="196" y1="97" x2="224" y2="97" stroke={ACCENT} strokeWidth="1" />
      <line x1="203" y1="76" x2="203" y2="104" stroke={ACCENT} strokeWidth="1" />
      <line x1="217" y1="76" x2="217" y2="104" stroke={ACCENT} strokeWidth="1" />
      <circle cx="210" cy="90" r="2.5" fill={ACCENT} />

      {/* External alignment fiducials */}
      <path d="M 116 84 L 116 96 M 110 90 L 122 90" stroke={SECONDARY} strokeWidth="1.15" />
      <path d="M 304 84 L 304 96 M 298 90 L 310 90" stroke={SECONDARY} strokeWidth="1.15" />
    </g>
  );
}

function MetroAvenue(): ReactNode {
  return (
    <g>
      {/* Horizon line and vanishing-point construction */}
      <line x1="36" y1="98" x2="384" y2="98" stroke={HAIRLINE} strokeWidth="1" />
      <circle cx="210" cy="98" r="2" fill={SECONDARY} />

      {/* Receding urban facade bays (left and right) */}
      <path d="M 46 38 L 194 92 L 194 98" stroke={SECONDARY} strokeWidth="1.1" />
      <path d="M 374 38 L 226 92 L 226 98" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="72" y1="48" x2="72" y2="132" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="118" y1="64" x2="118" y2="118" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="158" y1="79" x2="158" y2="107" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="348" y1="48" x2="348" y2="132" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="302" y1="64" x2="302" y2="118" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="262" y1="79" x2="262" y2="107" stroke={HAIRLINE} strokeWidth="1" />

      {/* Converging boulevard kerbs and lanes */}
      <line x1="194" y1="98" x2="46" y2="162" stroke={INK} strokeWidth="1.6" />
      <line x1="226" y1="98" x2="374" y2="162" stroke={INK} strokeWidth="1.6" />
      <line x1="202" y1="98" x2="122" y2="162" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="218" y1="98" x2="298" y2="162" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="210" y1="98" x2="210" y2="162" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="4 4" />

      {/* Autonomous signal gantry frame */}
      <rect x="86" y="42" width="10" height="114" stroke={INK} strokeWidth="1.5" />
      <rect x="324" y="42" width="10" height="114" stroke={INK} strokeWidth="1.5" />
      <rect x="86" y="38" width="248" height="14" stroke={INK} strokeWidth="1.55" />
      {/* Gantry truss diagonals */}
      <line x1="96" y1="52" x2="128" y2="38" stroke={SECONDARY} strokeWidth="1" />
      <line x1="128" y1="38" x2="160" y2="52" stroke={SECONDARY} strokeWidth="1" />
      <line x1="260" y1="52" x2="292" y2="38" stroke={SECONDARY} strokeWidth="1" />
      <line x1="292" y1="38" x2="324" y2="52" stroke={SECONDARY} strokeWidth="1" />

      {/* Signal pods and autonomous lidar scan rays */}
      <rect x="148" y="52" width="18" height="10" stroke={INK} strokeWidth="1.3" />
      <rect x="254" y="52" width="18" height="10" stroke={INK} strokeWidth="1.3" />
      <rect x="196" y="52" width="28" height="14" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.5" />
      <circle cx="210" cy="59" r="2.4" fill={ACCENT} />

      <line x1="210" y1="66" x2="152" y2="148" stroke={ACCENT} strokeWidth="1.15" strokeDasharray="3 3" />
      <line x1="210" y1="66" x2="268" y2="148" stroke={ACCENT} strokeWidth="1.15" strokeDasharray="3 3" />
      <path d="M 166 128 Q 210 138 254 128" stroke={ACCENT} strokeWidth="1.25" />
    </g>
  );
}

function BenchmarkCaliper(): ReactNode {
  return (
    <g>
      {/* Graduated main scale beam */}
      <rect x="64" y="40" width="292" height="14" stroke={INK} strokeWidth="1.55" />
      {[84, 104, 124, 144, 164, 184, 204, 224, 244, 264, 284, 304, 324, 344].map((x, idx) => (
        <line
          key={x}
          x1={x}
          y1="54"
          x2={x}
          y2={idx % 2 === 0 ? 46 : 49}
          stroke={idx % 2 === 0 ? INK : SECONDARY}
          strokeWidth="1"
        />
      ))}

      {/* Fixed left caliper jaw */}
      <path d="M 118 40 L 146 40 L 146 146 L 134 146 L 118 112 Z" stroke={INK} strokeWidth="1.6" />
      <line x1="146" y1="54" x2="146" y2="146" stroke={INK} strokeWidth="1.6" />

      {/* Sliding vernier carriage and right jaw */}
      <rect x="268" y="34" width="38" height="26" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.45" />
      <line x1="287" y1="24" x2="287" y2="34" stroke={ACCENT} strokeWidth="1.5" />
      <line x1="281" y1="24" x2="293" y2="24" stroke={ACCENT} strokeWidth="1.5" />
      <path d="M 274 60 L 302 60 L 302 112 L 286 146 L 274 146 Z" stroke={INK} strokeWidth="1.6" />

      {/* Faceted geometric polyhedron held between jaws */}
      <path d="M 210 66 L 272 90 L 272 126 L 210 150 L 148 126 L 148 90 Z" stroke={INK} strokeWidth="1.65" />
      <path d="M 210 66 L 236 108 L 210 150 L 184 108 Z" stroke={SECONDARY} strokeWidth="1.2" />
      <line x1="148" y1="90" x2="236" y2="108" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="272" y1="90" x2="184" y2="108" stroke={SECONDARY} strokeWidth="1.1" />
      <line x1="148" y1="126" x2="184" y2="108" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="272" y1="126" x2="236" y2="108" stroke={HAIRLINE} strokeWidth="1" />
      <line x1="184" y1="108" x2="236" y2="108" stroke={ACCENT} strokeWidth="1.25" />

      {/* Calibrated contact markers */}
      <circle cx="148" cy="108" r="2.4" fill={ACCENT} />
      <circle cx="272" cy="108" r="2.4" fill={ACCENT} />
      <line x1="148" y1="158" x2="272" y2="158" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 3" />
    </g>
  );
}

function BaseloadDome(): ReactNode {
  return (
    <g>
      {/* Site ground datum */}
      <line x1="38" y1="142" x2="382" y2="142" stroke={INK} strokeWidth="1.45" />
      <line x1="210" y1="18" x2="210" y2="142" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="3 4" />

      {/* Left parabolic cooling tower silhouette */}
      <path d="M 80 62 Q 88 102 68 142" stroke={INK} strokeWidth="1.5" />
      <path d="M 116 62 Q 108 102 128 142" stroke={INK} strokeWidth="1.5" />
      <ellipse cx="98" cy="62" rx="18" ry="4" stroke={SECONDARY} strokeWidth="1.2" />
      <path d="M 84 48 Q 98 34 112 48" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />
      <line x1="80" y1="102" x2="116" y2="102" stroke={HAIRLINE} strokeWidth="1" />

      {/* Right parabolic cooling tower silhouette */}
      <path d="M 304 62 Q 312 102 292 142" stroke={INK} strokeWidth="1.5" />
      <path d="M 340 62 Q 332 102 352 142" stroke={INK} strokeWidth="1.5" />
      <ellipse cx="322" cy="62" rx="18" ry="4" stroke={SECONDARY} strokeWidth="1.2" />
      <path d="M 308 48 Q 322 34 336 48" stroke={HAIRLINE} strokeWidth="1" strokeDasharray="2 3" />
      <line x1="304" y1="102" x2="340" y2="102" stroke={HAIRLINE} strokeWidth="1" />

      {/* Central containment dome */}
      <path d="M 164 142 L 164 84 A 46 46 0 0 1 256 84 L 256 142" stroke={INK} strokeWidth="1.7" />
      <path d="M 174 142 L 174 84 A 36 36 0 0 1 246 84 L 246 142" stroke={SECONDARY} strokeWidth="1.05" />
      <line x1="164" y1="84" x2="256" y2="84" stroke={SECONDARY} strokeWidth="1.15" />

      {/* Core medallion */}
      <circle cx="210" cy="108" r="14" fill={ACCENT_TINT} stroke={ACCENT} strokeWidth="1.45" />
      <circle cx="210" cy="108" r="5" stroke={ACCENT} strokeWidth="1.3" />
      <circle cx="210" cy="108" r="1.8" fill={ACCENT} />

      {/* Grid bus bar and feeder taps */}
      <line x1="62" y1="158" x2="358" y2="158" stroke={ACCENT} strokeWidth="1.7" />
      <line x1="98" y1="142" x2="98" y2="158" stroke={SECONDARY} strokeWidth="1.2" />
      <line x1="210" y1="142" x2="210" y2="158" stroke={ACCENT} strokeWidth="1.5" />
      <line x1="322" y1="142" x2="322" y2="158" stroke={SECONDARY} strokeWidth="1.2" />
      <circle cx="98" cy="158" r="2.6" fill={ACCENT} />
      <circle cx="210" cy="158" r="3" fill={ACCENT} />
      <circle cx="322" cy="158" r="2.6" fill={ACCENT} />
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
  'carbon-border': CarbonBorder,
  'grid-pylons': GridPylons,
  'vaccine-vault': VaccineVault,
  'sovereign-ledger': SovereignLedger,
  'maritime-strait': MaritimeStrait,
  'anchor-pendulum': AnchorPendulum,
  'offshore-turbines': OffshoreTurbines,
  'talent-atelier': TalentAtelier,
  'protocol-rings': ProtocolRings,
  'compute-cluster': ComputeCluster,
  'wafer-lattice': WaferLattice,
  'metro-avenue': MetroAvenue,
  'benchmark-caliper': BenchmarkCaliper,
  'baseload-dome': BaseloadDome,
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
