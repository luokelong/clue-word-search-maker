import React from 'react';

/**
 * 100% pure inline-attribute SVG vector artwork for the Classic Press theme.
 * Vintage literary & bookplate aesthetic: deep editorial navy + antique brass + parchment cream.
 * Flat fills and crisp strokes only — no <filter>, gradients, or <foreignObject>.
 */

const NAVY = '#1B365D';
const NAVY_DARK = '#10233E';
const NAVY_SOFT = '#3C567A';
const BRASS = '#A6864B';
const BRASS_LIGHT = '#C7AA6B';
const BRASS_PALE = '#E8D9B5';
const PARCHMENT = '#F6F1E5';
const CRIMSON_SEAL = '#8B2635';

export function FourPointStar({
  cx,
  cy,
  r,
  color = BRASS,
}: {
  cx: number;
  cy: number;
  r: number;
  color?: string;
}) {
  const ir = r * 0.28;
  return (
    <polygon
      points={`${cx},${cy - r} ${cx + ir},${cy - ir} ${cx + r},${cy} ${cx + ir},${cy + ir} ${cx},${cy + r} ${cx - ir},${cy + ir} ${cx - r},${cy} ${cx - ir},${cy - ir}`}
      fill={color}
    />
  );
}

export function DiamondFleuron({
  cx,
  cy,
  r = 5.5,
  color = BRASS,
}: {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <polygon
        points={`0,${-r} ${r * 0.72},0 0,${r} ${-r * 0.72},0`}
        fill="none"
        stroke={color}
        strokeWidth={0.9}
      />
      <polygon
        points={`0,${-r * 0.48} ${r * 0.34},0 0,${r * 0.48} ${-r * 0.34},0`}
        fill={color}
      />
      <circle cx={-r - 3.2} cy={0} r={1.1} fill={color} />
      <circle cx={r + 3.2} cy={0} r={1.1} fill={color} />
    </g>
  );
}

/**
 * Symmetrical vintage bookplate corner filigree (drawn in top-left quadrant, mirrored to all 4 corners)
 */
function CornerScrollwork({ compact }: { compact: boolean }) {
  const scale = compact ? 0.78 : 1;
  return (
    <g transform={`scale(${scale})`}>
      {/* Corner square inset jewel */}
      <rect
        x={4}
        y={4}
        width={11}
        height={11}
        fill={PARCHMENT}
        stroke={NAVY}
        strokeWidth={0.95}
      />
      <polygon points="9.5,6 13,9.5 9.5,13 6,9.5" fill={BRASS} />

      {/* Horizontal Victorian scrollwork flourish */}
      <path
        d="M 16 9.5 C 28 9.5, 34 3.5, 44 5.5 C 52 7, 52 15.5, 44 16 C 38 16.3, 36 11.5, 41 10.2"
        fill="none"
        stroke={NAVY}
        strokeWidth={1.15}
        strokeLinecap="round"
      />
      <path
        d="M 46 8.5 C 58 3, 70 4, 80 8.5 C 88 12, 96 10, 104 8.5"
        fill="none"
        stroke={BRASS}
        strokeWidth={1.05}
        strokeLinecap="round"
      />
      <path
        d="M 52 13 C 60 17, 68 15, 73 10.5"
        fill="none"
        stroke={NAVY_SOFT}
        strokeWidth={0.85}
        strokeLinecap="round"
      />
      {/* Small horizontal leaf buds & dots */}
      <path d="M 27 8.5 C 29 4, 35 3.5, 36 7.5 C 32 8.5, 29 9.5, 27 8.5 Z" fill={BRASS_LIGHT} stroke={NAVY} strokeWidth={0.6} />
      <path d="M 63 7.5 C 66 4, 71 4.2, 72 7.5 C 69 8.5, 65 8.5, 63 7.5 Z" fill={BRASS} />
      <circle cx={86} cy={6.5} r={1.5} fill={NAVY} />
      <circle cx={94} cy={12} r={1.3} fill={BRASS} />
      <circle cx={108} cy={8.5} r={1.6} fill={NAVY} />

      {/* Vertical Victorian scrollwork flourish */}
      <path
        d="M 9.5 16 C 9.5 28, 3.5 34, 5.5 44 C 7 52, 15.5 52, 16 44 C 16.3 38, 11.5 36, 10.2 41"
        fill="none"
        stroke={NAVY}
        strokeWidth={1.15}
        strokeLinecap="round"
      />
      <path
        d="M 8.5 46 C 3 58, 4 70, 8.5 80 C 12 88, 10 96, 8.5 104"
        fill="none"
        stroke={BRASS}
        strokeWidth={1.05}
        strokeLinecap="round"
      />
      <path
        d="M 13 52 C 17 60, 15 68, 10.5 73"
        fill="none"
        stroke={NAVY_SOFT}
        strokeWidth={0.85}
        strokeLinecap="round"
      />
      {/* Small vertical leaf buds & dots */}
      <path d="M 8.5 27 C 4 29, 3.5 35, 7.5 36 C 8.5 32, 9.5 29, 8.5 27 Z" fill={BRASS_LIGHT} stroke={NAVY} strokeWidth={0.6} />
      <path d="M 7.5 63 C 4 66, 4.2 71, 7.5 72 C 8.5 69, 8.5 65, 7.5 63 Z" fill={BRASS} />
      <circle cx={6.5} cy={86} r={1.5} fill={NAVY} />
      <circle cx={12} cy={94} r={1.3} fill={BRASS} />
      <circle cx={8.5} cy={108} r={1.6} fill={NAVY} />

      {/* Diagonal inner flourish accent */}
      <path
        d="M 15.5 15.5 C 22 18, 25 22, 24 27 C 21 25, 18 22, 15.5 15.5 Z"
        fill={BRASS_PALE}
        stroke={NAVY}
        strokeWidth={0.65}
      />
    </g>
  );
}

export function ClassicCornerFrame({
  innerX,
  innerY,
  innerW,
  innerH,
  compact = false,
}: {
  innerX: number;
  innerY: number;
  innerW: number;
  innerH: number;
  compact?: boolean;
}) {
  const rightX = innerX + innerW;
  const bottomY = innerY + innerH;

  return (
    <g>
      {/* Classic outer navy double-rule border */}
      <rect
        x={innerX}
        y={innerY}
        width={innerW}
        height={innerH}
        fill="none"
        stroke={NAVY}
        strokeWidth={1.35}
      />
      <rect
        x={innerX + 4}
        y={innerY + 4}
        width={innerW - 8}
        height={innerH - 8}
        fill="none"
        stroke={BRASS}
        strokeWidth={0.6}
      />

      {/* Four mirrored corner flourishes */}
      <g transform={`translate(${innerX}, ${innerY})`}>
        <CornerScrollwork compact={compact} />
      </g>
      <g transform={`translate(${rightX}, ${innerY}) scale(-1, 1)`}>
        <CornerScrollwork compact={compact} />
      </g>
      <g transform={`translate(${innerX}, ${bottomY}) scale(1, -1)`}>
        <CornerScrollwork compact={compact} />
      </g>
      <g transform={`translate(${rightX}, ${bottomY}) scale(-1, -1)`}>
        <CornerScrollwork compact={compact} />
      </g>
    </g>
  );
}

export function ClassicTopCrown({ cx, cy, compact = false }: { cx: number; cy: number; compact?: boolean }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <line x1={compact ? -46 : -66} y1={0} x2={-16} y2={0} stroke={BRASS} strokeWidth={0.75} />
      <line x1={16} y1={0} x2={compact ? 46 : 66} y2={0} stroke={BRASS} strokeWidth={0.75} />
      <FourPointStar cx={compact ? -32 : -46} cy={0} r={4.2} color={BRASS} />
      <FourPointStar cx={compact ? 32 : 46} cy={0} r={4.2} color={BRASS} />
      <circle cx={compact ? -50 : -70} cy={0} r={1.4} fill={NAVY} />
      <circle cx={compact ? 50 : 70} cy={0} r={1.4} fill={NAVY} />
      {/* Center bookplate diamond rosette */}
      <polygon points="0,-7.5 11,0 0,7.5 -11,0" fill={PARCHMENT} stroke={NAVY} strokeWidth={0.95} />
      <polygon points="0,-4.2 6,0 0,4.2 -6,0" fill={BRASS} />
      <circle cx={0} cy={0} r={1.4} fill={NAVY} />
    </g>
  );
}

export function ClassicBookplateDivider({ cx, cy, halfWidth = 104 }: { cx: number; cy: number; halfWidth?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <line x1={-halfWidth} y1={0} x2={-22} y2={0} stroke={NAVY} strokeWidth={0.85} />
      <line x1={22} y1={0} x2={halfWidth} y2={0} stroke={NAVY} strokeWidth={0.85} />
      <line x1={-halfWidth + 14} y1={2.4} x2={-26} y2={2.4} stroke={BRASS} strokeWidth={0.55} />
      <line x1={26} y1={2.4} x2={halfWidth - 14} y2={2.4} stroke={BRASS} strokeWidth={0.55} />
      {/* End curls */}
      <circle cx={-halfWidth - 3.5} cy={0} r={1.8} fill={BRASS} />
      <circle cx={halfWidth + 3.5} cy={0} r={1.8} fill={BRASS} />
      {/* Center filigreed clasp */}
      <path
        d="M -19 0 C -14 -5.5, -7 -5.5, 0 0 C 7 -5.5, 14 -5.5, 19 0 C 14 5.5, 7 5.5, 0 0 C -7 5.5, -14 5.5, -19 0 Z"
        fill={PARCHMENT}
        stroke={NAVY}
        strokeWidth={0.9}
      />
      <polygon points="0,-4.2 4.2,0 0,4.2 -4.2,0" fill={BRASS} />
    </g>
  );
}

/**
 * Vintage notched-corner double-rule frame with antique brass corner squares around the letter grid
 */
export function ClassicGridBorder({
  x,
  y,
  width,
  height,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  const pad = 3.5;
  const sq = 7.5;
  const corners = [
    { cx: x - pad, cy: y - pad },
    { cx: x + width + pad - sq, cy: y - pad },
    { cx: x - pad, cy: y + height + pad - sq },
    { cx: x + width + pad - sq, cy: y + height + pad - sq },
  ];

  return (
    <g>
      {/* Outer solid navy frame */}
      <rect
        x={x - pad}
        y={y - pad}
        width={width + pad * 2}
        height={height + pad * 2}
        fill="#FFFFFF"
        stroke={NAVY}
        strokeWidth={1.4}
      />
      {/* Brass decorative dotted trim */}
      <rect
        x={x - 0.8}
        y={y - 0.8}
        width={width + 1.6}
        height={height + 1.6}
        fill="none"
        stroke={BRASS}
        strokeWidth={0.9}
        strokeDasharray="3.5 2.5"
      />
      {/* Inner crisp navy border */}
      <rect
        x={x + 2}
        y={y + 2}
        width={width - 4}
        height={height - 4}
        fill="#FFFFFF"
        stroke={NAVY}
        strokeWidth={0.85}
      />
      {/* Four corner brass bookplate squares */}
      {corners.map((c, idx) => (
        <g key={idx}>
          <rect
            x={c.cx}
            y={c.cy}
            width={sq}
            height={sq}
            fill={PARCHMENT}
            stroke={NAVY}
            strokeWidth={0.95}
          />
          <rect
            x={c.cx + 2.1}
            y={c.cy + 2.1}
            width={sq - 4.2}
            height={sq - 4.2}
            fill={BRASS}
          />
        </g>
      ))}
    </g>
  );
}

/* --- Literary Vector Vignettes (Pure Flat SVG Primitives) --- */

function FountainPenVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(-32)`}>
      {/* Pen barrel */}
      <rect x={-18} y={-5} width={28} height={9.5} rx={3.5} fill={NAVY} stroke={NAVY_DARK} strokeWidth={1.1} />
      {/* Brass ring & clip */}
      <rect x={3} y={-5.3} width={4} height={10.1} fill={BRASS} stroke={NAVY_DARK} strokeWidth={0.8} />
      <line x1={-13} y1={-1.8} x2={1} y2={-1.8} stroke={BRASS_LIGHT} strokeWidth={1.4} strokeLinecap="round" />
      {/* Grip cone */}
      <polygon points="10,-4.5 17,-2.5 17,2.5 10,4.5" fill={NAVY_SOFT} stroke={NAVY_DARK} strokeWidth={1} />
      {/* Gold nib */}
      <polygon
        points="17,-3 29,0 17,3 19.5,0"
        fill={BRASS_LIGHT}
        stroke={NAVY_DARK}
        strokeWidth={1}
        strokeLinejoin="round"
      />
      <line x1={19.5} y1={0} x2={27} y2={0} stroke={NAVY_DARK} strokeWidth={0.8} />
      <circle cx={21.5} cy={0} r={1} fill={NAVY_DARK} />
    </g>
  );
}

function OpenBookVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Dark navy cover under-edge */}
      <path
        d="M -25 -6 Q -12 -10 0 -5 Q 12 -10 25 -6 L 23 -1 Q 12 -5 0 0 Q -12 -5 -23 -1 Z"
        fill={NAVY}
        stroke={NAVY_DARK}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Left cream page */}
      <path
        d="M -23 -24 Q -12 -28 0 -22 L 0 -4 Q -12 -9 -23 -6 Z"
        fill={PARCHMENT}
        stroke={NAVY_DARK}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Right cream page */}
      <path
        d="M 23 -24 Q 12 -28 0 -22 L 0 -4 Q 12 -9 23 -6 Z"
        fill="#FFFFFF"
        stroke={NAVY_DARK}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Printed page lines */}
      <line x1={-18} y1={-19} x2={-5} y2={-17.5} stroke={NAVY_SOFT} strokeWidth={0.85} strokeLinecap="round" />
      <line x1={-18} y1={-15} x2={-5} y2={-13.5} stroke={NAVY_SOFT} strokeWidth={0.85} strokeLinecap="round" />
      <line x1={-18} y1={-11} x2={-7} y2={-9.8} stroke={NAVY_SOFT} strokeWidth={0.85} strokeLinecap="round" />
      <line x1={5} y1={-17.5} x2={18} y2={-19} stroke={NAVY_SOFT} strokeWidth={0.85} strokeLinecap="round" />
      <line x1={5} y1={-13.5} x2={18} y2={-15} stroke={NAVY_SOFT} strokeWidth={0.85} strokeLinecap="round" />
      <line x1={7} y1={-9.8} x2={18} y2={-11} stroke={NAVY_SOFT} strokeWidth={0.85} strokeLinecap="round" />
      {/* Bookmark ribbon */}
      <polygon points="3,-22 7,-22 7,-9 5,-11.5 3,-9" fill={CRIMSON_SEAL} />
    </g>
  );
}

function MagnifyingGlassVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Turned handle */}
      <line x1={6} y1={-14} x2={18} y2={-2} stroke={NAVY_DARK} strokeWidth={6.4} strokeLinecap="round" />
      <line x1={6} y1={-14} x2={18} y2={-2} stroke={NAVY} strokeWidth={4.2} strokeLinecap="round" />
      {/* Brass collar */}
      <line x1={5} y1={-15} x2={8.5} y2={-11.5} stroke={BRASS_LIGHT} strokeWidth={5.2} strokeLinecap="round" />
      {/* Outer brass lens ring */}
      <circle cx={-3} cy={-24} r={13} fill={BRASS} stroke={NAVY_DARK} strokeWidth={1.15} />
      <circle cx={-3} cy={-24} r={10} fill="#EAF1F7" stroke={NAVY_DARK} strokeWidth={0.95} />
      {/* Crisp glass gleam */}
      <path d="M -8.5 -28.5 A 6.8 6.8 0 0 1 -1 -30.5" fill="none" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
      <circle cx={-9.5} cy={-25} r={1.1} fill="#FFFFFF" />
    </g>
  );
}

function PocketWatchVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Top fob loop & crown */}
      <circle cx={0} cy={-35.5} r={4} fill="none" stroke={BRASS} strokeWidth={1.4} />
      <rect x={-2.5} y={-32.5} width={5} height={3.5} rx={0.8} fill={BRASS_LIGHT} stroke={NAVY_DARK} strokeWidth={0.85} />
      {/* Watch casing */}
      <circle cx={0} cy={-16} r={14} fill={BRASS} stroke={NAVY_DARK} strokeWidth={1.15} />
      <circle cx={0} cy={-16} r={11.2} fill={PARCHMENT} stroke={NAVY_DARK} strokeWidth={0.85} />
      {/* Dial ticks */}
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * 7.6}
            y1={-16 + Math.sin(rad) * 7.6}
            x2={Math.cos(rad) * 9.8}
            y2={-16 + Math.sin(rad) * 9.8}
            stroke={NAVY}
            strokeWidth={1.1}
            strokeLinecap="round"
          />
        );
      })}
      {/* Hands */}
      <line x1={0} y1={-16} x2={0} y2={-22.5} stroke={NAVY_DARK} strokeWidth={1.35} strokeLinecap="round" />
      <line x1={0} y1={-16} x2={5.5} y2={-14} stroke={NAVY_DARK} strokeWidth={1.15} strokeLinecap="round" />
      <circle cx={0} cy={-16} r={1.5} fill={BRASS} stroke={NAVY_DARK} strokeWidth={0.6} />
    </g>
  );
}

function InkwellQuillVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Feather quill rising right */}
      <path
        d="M 2 -16 C 6 -28, 16 -38, 22 -40 C 20 -30, 14 -21, 5 -15 Z"
        fill={PARCHMENT}
        stroke={NAVY_DARK}
        strokeWidth={1.05}
        strokeLinejoin="round"
      />
      <path d="M 1 -14 C 7 -24, 14 -33, 20 -38" fill="none" stroke={BRASS} strokeWidth={1.1} strokeLinecap="round" />
      {/* Glass & navy inkwell bottle */}
      <path
        d="M -10 -14 L 10 -14 L 13 -3 C 13 -1, 11 0, 9 0 L -9 0 C -11 0, -13 -1, -13 -3 Z"
        fill={NAVY}
        stroke={NAVY_DARK}
        strokeWidth={1.15}
        strokeLinejoin="round"
      />
      {/* Bottle neck & rim */}
      <rect x={-5.5} y={-19} width={11} height={5} rx={1.2} fill={BRASS_LIGHT} stroke={NAVY_DARK} strokeWidth={1} />
      {/* Vintage label */}
      <rect x={-6.5} y={-10} width={13} height={6.5} rx={1} fill={PARCHMENT} stroke={BRASS} strokeWidth={0.7} />
      <line x1={-3.5} y1={-7.5} x2={3.5} y2={-7.5} stroke={NAVY} strokeWidth={0.85} />
      <line x1={-2.5} y1={-5.5} x2={2.5} y2={-5.5} stroke={NAVY_SOFT} strokeWidth={0.75} />
    </g>
  );
}

function BookStackVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Bottom book (Navy) */}
      <rect x={-21} y={-11} width={42} height={11} rx={2} fill={NAVY} stroke={NAVY_DARK} strokeWidth={1.15} />
      <rect x={-16} y={-9} width={34} height={7} rx={1} fill={PARCHMENT} stroke={NAVY_DARK} strokeWidth={0.75} />
      <line x1={-12} y1={-5.5} x2={14} y2={-5.5} stroke={BRASS} strokeWidth={0.9} />

      {/* Middle book (Crimson) */}
      <rect x={-18} y={-21.5} width={37} height={10.5} rx={2} fill={CRIMSON_SEAL} stroke={NAVY_DARK} strokeWidth={1.15} />
      <line x1={-12} y1={-21.5} x2={-12} y2={-11} stroke={BRASS_LIGHT} strokeWidth={1.3} />
      <line x1={12} y1={-21.5} x2={12} y2={-11} stroke={BRASS_LIGHT} strokeWidth={1.3} />
      <rect x={-6} y={-18.2} width={12} height={4} rx={0.6} fill={PARCHMENT} />

      {/* Top book (Brass) */}
      <rect x={-15} y={-31} width={31} height={9.5} rx={1.8} fill={BRASS} stroke={NAVY_DARK} strokeWidth={1.15} />
      <rect x={-10} y={-29} width={22} height={5.5} rx={0.8} fill={PARCHMENT} stroke={NAVY_DARK} strokeWidth={0.7} />

      {/* Small brass star above stack */}
      <FourPointStar cx={0} cy={-40} r={4.5} color={BRASS} />
    </g>
  );
}

function HourglassVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Top & bottom caps */}
      <rect x={-15} y={-44} width={30} height={4} rx={1.4} fill={NAVY} stroke={NAVY_DARK} strokeWidth={1} />
      <rect x={-15} y={-4} width={30} height={4} rx={1.4} fill={NAVY} stroke={NAVY_DARK} strokeWidth={1} />
      {/* Side brass pillars */}
      <line x1={-11.5} y1={-40} x2={-11.5} y2={-4} stroke={BRASS} strokeWidth={1.8} />
      <line x1={11.5} y1={-40} x2={11.5} y2={-4} stroke={BRASS} strokeWidth={1.8} />
      {/* Glass bulbs */}
      <path
        d="M -9 -40 L 9 -40 C 9 -30, 2 -25, 2 -22 C 2 -19, 9 -14, 9 -4 L -9 -4 C -9 -14, -2 -19, -2 -22 C -2 -25, -9 -30, -9 -40 Z"
        fill="#F8FAFC"
        stroke={NAVY_DARK}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Upper sand */}
      <path d="M -5.5 -32 L 5.5 -32 C 4 -27, 1 -25, 0 -24 C -1 -25, -4 -27, -5.5 -32 Z" fill={BRASS_LIGHT} />
      {/* Lower sand pile */}
      <path d="M -7 -5 L 7 -5 C 5 -11, 2 -13.5, 0 -14 C -2 -13.5, -5 -11, -7 -5 Z" fill={BRASS} />
      {/* Falling sand stream */}
      <line x1={0} y1={-23} x2={0} y2={-14} stroke={BRASS} strokeWidth={1} strokeDasharray="1.5 1.5" />
    </g>
  );
}

export function ClassicFooterMotif({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <line x1={-66} y1={0} x2={-18} y2={0} stroke={BRASS} strokeWidth={0.8} />
      <line x1={18} y1={0} x2={66} y2={0} stroke={BRASS} strokeWidth={0.8} />
      <FourPointStar cx={-48} cy={0} r={4} color={BRASS} />
      <FourPointStar cx={-28} cy={0} r={5.2} color={NAVY} />
      <FourPointStar cx={28} cy={0} r={5.2} color={NAVY} />
      <FourPointStar cx={48} cy={0} r={4} color={BRASS} />

      {/* Wax seal crest */}
      <circle cx={0} cy={0} r={9.5} fill={CRIMSON_SEAL} stroke={NAVY_DARK} strokeWidth={0.9} />
      <circle cx={0} cy={0} r={6.8} fill="none" stroke={BRASS_PALE} strokeWidth={0.75} strokeDasharray="2 1.6" />
      <FourPointStar cx={0} cy={0} r={4.2} color={BRASS_PALE} />
    </g>
  );
}

export function ClassicPuzzleDecorations({
  gridX,
  gridY,
  gridSizePt,
  innerX,
  innerY,
  innerW,
  centerX,
}: {
  gridX: number;
  gridY: number;
  gridSizePt: number;
  innerX: number;
  innerY: number;
  innerW: number;
  centerX: number;
}) {
  const rightEdge = innerX + innerW;
  const charBaseY = gridY - 5.5;
  const leftMarginMidX = (innerX + gridX) / 2;
  const rightMarginMidX = (gridX + gridSizePt + rightEdge) / 2;
  const gridMidY = gridY + gridSizePt * 0.5;
  const gridBottomY = gridY + gridSizePt;

  return (
    <g>
      {/* Top center crown */}
      <ClassicTopCrown cx={centerX} cy={innerY + 18} />

      {/* 5 vintage literary vignettes perched cleanly above the letter grid */}
      <g transform={`translate(${gridX + gridSizePt * 0.09}, ${charBaseY - 12}) scale(0.84)`}>
        <FountainPenVignette x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.30}, ${charBaseY}) scale(0.84)`}>
        <OpenBookVignette x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.52}, ${charBaseY + 1}) scale(0.84)`}>
        <MagnifyingGlassVignette x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.72}, ${charBaseY + 1}) scale(0.82)`}>
        <PocketWatchVignette x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.92}, ${charBaseY}) scale(0.84)`}>
        <InkwellQuillVignette x={0} y={0} />
      </g>

      {/* Subtle brass stars tucked above vignettes */}
      <FourPointStar cx={gridX + gridSizePt * 0.19} cy={charBaseY - 30} r={4.8} color={BRASS} />
      <FourPointStar cx={gridX + gridSizePt * 0.62} cy={charBaseY - 31} r={4.5} color={NAVY_SOFT} />
      <FourPointStar cx={gridX + gridSizePt * 0.82} cy={charBaseY - 29} r={4.2} color={BRASS} />

      {/* Left margin fleurons & stars */}
      <DiamondFleuron cx={leftMarginMidX - 4} cy={gridY + 18} r={5.5} color={BRASS} />
      <FourPointStar cx={leftMarginMidX + 12} cy={gridY + 62} r={5.2} color={NAVY} />
      <FourPointStar cx={leftMarginMidX - 10} cy={gridY + 98} r={3.8} color={BRASS} />
      <DiamondFleuron cx={leftMarginMidX + 4} cy={gridMidY + 14} r={5} color={NAVY_SOFT} />
      <FourPointStar cx={leftMarginMidX - 8} cy={gridMidY + 56} r={4.2} color={BRASS} />

      {/* Right margin fleurons & stars */}
      <FourPointStar cx={rightMarginMidX + 4} cy={gridY + 12} r={5} color={NAVY} />
      <DiamondFleuron cx={rightMarginMidX - 4} cy={gridY + 54} r={5.5} color={BRASS} />
      <FourPointStar cx={rightMarginMidX + 10} cy={gridY + 94} r={4} color={BRASS} />
      <DiamondFleuron cx={rightMarginMidX - 2} cy={gridMidY + 18} r={5} color={NAVY_SOFT} />
      <FourPointStar cx={rightMarginMidX + 8} cy={gridMidY + 56} r={4.4} color={BRASS} />

      {/* Stacked vintage books (bottom-left) & brass hourglass (bottom-right) */}
      <g transform={`translate(${leftMarginMidX + 2}, ${gridBottomY + 2}) scale(0.92)`}>
        <BookStackVignette x={0} y={0} />
      </g>
      <g transform={`translate(${rightMarginMidX - 2}, ${gridBottomY + 2}) scale(0.92)`}>
        <HourglassVignette x={0} y={0} />
      </g>
    </g>
  );
}
