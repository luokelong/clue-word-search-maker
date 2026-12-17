import React from 'react';

/**
 * 100% pure inline-attribute SVG vector artwork for the Modern Warm theme.
 * Botanical boho artisan aesthetic: warm sand, terracotta, sage eucalyptus, sun ochre & espresso ink.
 * Flat fills and crisp strokes only — no <filter>, gradients, or <foreignObject>.
 */

const TERRACOTTA = '#C66B4E';
const TERRACOTTA_DEEP = '#9F4F36';
const SAGE = '#6A8570';
const SAGE_LIGHT = '#8FA894';
const OCHRE = '#D49A4A';
const OCHRE_PALE = '#EDD3A4';
const BLUSH = '#E2B49A';
const ESPRESSO = '#3A2B24';
const SAND_LIGHT = '#FDF9F4';

export function BohoSparkle({
  cx,
  cy,
  r,
  color = OCHRE,
}: {
  cx: number;
  cy: number;
  r: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <line x1={0} y1={-r} x2={0} y2={r} stroke={color} strokeWidth={1.1} strokeLinecap="round" />
      <line x1={-r} y1={0} x2={r} y2={0} stroke={color} strokeWidth={1.1} strokeLinecap="round" />
      <line
        x1={-r * 0.55}
        y1={-r * 0.55}
        x2={r * 0.55}
        y2={r * 0.55}
        stroke={color}
        strokeWidth={0.85}
        strokeLinecap="round"
      />
      <line
        x1={-r * 0.55}
        y1={r * 0.55}
        x2={r * 0.55}
        y2={-r * 0.55}
        stroke={color}
        strokeWidth={0.85}
        strokeLinecap="round"
      />
      <circle cx={0} cy={0} r={Math.max(1, r * 0.18)} fill={color} />
    </g>
  );
}

function MiniCrescent({ cx, cy, r = 5.5, color = OCHRE }: { cx: number; cy: number; r?: number; color?: string }) {
  return (
    <path
      d={`M ${cx + r * 0.35} ${cy - r} A ${r} ${r} 0 1 0 ${cx + r * 0.35} ${cy + r} A ${r * 0.72} ${r * 0.72} 0 1 1 ${cx + r * 0.35} ${cy - r} Z`}
      fill={color}
    />
  );
}

/**
 * Corner eucalyptus & botanical sprig cluster (drawn top-left, mirrored cleanly to all 4 corners)
 */
function EucalyptusCornerSprig({ compact }: { compact: boolean }) {
  const scale = compact ? 0.78 : 1;
  const hLeaves = [
    { x: 24, y: 8.5, rx: 5.5, ry: 3.2, rot: -26, side: -1 },
    { x: 38, y: 8.5, rx: 5.8, ry: 3.3, rot: 28, side: 1 },
    { x: 52, y: 8.5, rx: 5.4, ry: 3.1, rot: -24, side: -1 },
    { x: 66, y: 8.5, rx: 5.0, ry: 2.9, rot: 24, side: 1 },
    { x: 80, y: 8.5, rx: 4.5, ry: 2.6, rot: -20, side: -1 },
    { x: 93, y: 8.5, rx: 3.8, ry: 2.3, rot: 18, side: 1 },
  ];
  const vLeaves = [
    { x: 8.5, y: 24, rx: 3.2, ry: 5.5, rot: 26, side: -1 },
    { x: 8.5, y: 38, rx: 3.3, ry: 5.8, rot: -28, side: 1 },
    { x: 8.5, y: 52, rx: 3.1, ry: 5.4, rot: 24, side: -1 },
    { x: 8.5, y: 66, rx: 2.9, ry: 5.0, rot: -24, side: 1 },
    { x: 8.5, y: 80, rx: 2.6, ry: 4.5, rot: 20, side: -1 },
    { x: 8.5, y: 93, rx: 2.3, ry: 3.8, rot: -18, side: 1 },
  ];

  return (
    <g transform={`scale(${scale})`}>
      {/* Horizontal arching sage stem */}
      <path d="M 10 9 Q 54 6, 106 9.5" fill="none" stroke={SAGE} strokeWidth={1.15} strokeLinecap="round" />
      {hLeaves.map((leaf, idx) => (
        <ellipse
          key={`h-${idx}`}
          cx={leaf.x}
          cy={leaf.y + leaf.side * 4.2}
          rx={leaf.rx}
          ry={leaf.ry}
          transform={`rotate(${leaf.rot} ${leaf.x} ${leaf.y + leaf.side * 4.2})`}
          fill={idx % 2 === 0 ? SAGE : SAGE_LIGHT}
          stroke={ESPRESSO}
          strokeWidth={0.5}
        />
      ))}
      {/* Horizontal terracotta berries */}
      <circle cx={31} cy={12} r={2.2} fill={TERRACOTTA} />
      <circle cx={60} cy={5.5} r={2} fill={OCHRE} />
      <circle cx={88} cy={12} r={1.8} fill={TERRACOTTA} />
      <ellipse cx={108} cy={9.5} rx={3.6} ry={2} fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.45} />

      {/* Vertical arching sage stem */}
      <path d="M 9 10 Q 6 54, 9.5 106" fill="none" stroke={SAGE} strokeWidth={1.15} strokeLinecap="round" />
      {vLeaves.map((leaf, idx) => (
        <ellipse
          key={`v-${idx}`}
          cx={leaf.x + leaf.side * 4.2}
          cy={leaf.y}
          rx={leaf.rx}
          ry={leaf.ry}
          transform={`rotate(${leaf.rot} ${leaf.x + leaf.side * 4.2} ${leaf.y})`}
          fill={idx % 2 === 0 ? SAGE : SAGE_LIGHT}
          stroke={ESPRESSO}
          strokeWidth={0.5}
        />
      ))}
      {/* Vertical terracotta berries */}
      <circle cx={12} cy={31} r={2.2} fill={TERRACOTTA} />
      <circle cx={5.5} cy={60} r={2} fill={OCHRE} />
      <circle cx={12} cy={88} r={1.8} fill={TERRACOTTA} />
      <ellipse cx={9.5} cy={108} rx={2} ry={3.6} fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.45} />

      {/* Corner terracotta blossom & ochre center */}
      <circle cx={10} cy={10} r={5.2} fill={TERRACOTTA} stroke={ESPRESSO} strokeWidth={0.6} />
      <circle cx={10} cy={10} r={2.2} fill={OCHRE_PALE} />
      <circle cx={16.5} cy={15.5} r={2.2} fill={OCHRE} />
    </g>
  );
}

export function ModernWarmCornerFrame({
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
      {/* Clean warm terracotta hairline frame */}
      <rect
        x={innerX}
        y={innerY}
        width={innerW}
        height={innerH}
        fill="none"
        stroke={TERRACOTTA}
        strokeWidth={1.05}
      />

      {/* Four mirrored botanical eucalyptus corners */}
      <g transform={`translate(${innerX}, ${innerY})`}>
        <EucalyptusCornerSprig compact={compact} />
      </g>
      <g transform={`translate(${rightX}, ${innerY}) scale(-1, 1)`}>
        <EucalyptusCornerSprig compact={compact} />
      </g>
      <g transform={`translate(${innerX}, ${bottomY}) scale(1, -1)`}>
        <EucalyptusCornerSprig compact={compact} />
      </g>
      <g transform={`translate(${rightX}, ${bottomY}) scale(-1, -1)`}>
        <EucalyptusCornerSprig compact={compact} />
      </g>
    </g>
  );
}

export function ModernWarmTopCrown({ cx, cy, compact = false }: { cx: number; cy: number; compact?: boolean }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <BohoSparkle cx={compact ? -32 : -46} cy={0} r={4.5} color={OCHRE} />
      <BohoSparkle cx={compact ? 32 : 46} cy={0} r={4.5} color={OCHRE} />
      <circle cx={compact ? -18 : -25} cy={1} r={1.8} fill={TERRACOTTA} />
      <circle cx={compact ? 18 : 25} cy={1} r={1.8} fill={TERRACOTTA} />
      {/* Mini boho rising sun */}
      <path d="M -9 3 A 9 9 0 0 1 9 3 Z" fill={OCHRE} />
      <line x1={-12} y1={3} x2={12} y2={3} stroke={TERRACOTTA} strokeWidth={1} strokeLinecap="round" />
      <line x1={0} y1={-9.5} x2={0} y2={-6.5} stroke={OCHRE} strokeWidth={1.1} strokeLinecap="round" />
      <line x1={-7.5} y1={-6.8} x2={-5.5} y2={-4.8} stroke={OCHRE} strokeWidth={1} strokeLinecap="round" />
      <line x1={7.5} y1={-6.8} x2={5.5} y2={-4.8} stroke={OCHRE} strokeWidth={1} strokeLinecap="round" />
    </g>
  );
}

export function ModernWarmDivider({ cx, cy, halfWidth = 98 }: { cx: number; cy: number; halfWidth?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <line x1={-halfWidth} y1={0} x2={-18} y2={0} stroke={TERRACOTTA} strokeWidth={0.85} />
      <line x1={18} y1={0} x2={halfWidth} y2={0} stroke={TERRACOTTA} strokeWidth={0.85} />
      <circle cx={-halfWidth - 3.5} cy={0} r={1.8} fill={SAGE} />
      <circle cx={halfWidth + 3.5} cy={0} r={1.8} fill={SAGE} />
      {/* Twin sage leaves & central ochre crescent */}
      <ellipse cx={-11} cy={0} rx={5.2} ry={2.4} fill={SAGE} />
      <ellipse cx={11} cy={0} rx={5.2} ry={2.4} fill={SAGE} />
      <MiniCrescent cx={0} cy={0} r={4.6} color={OCHRE} />
    </g>
  );
}

/**
 * Woven artisan terracotta & ochre stitch border framing a crisp white letter grid
 */
export function ModernWarmGridBorder({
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
  const t = 4.2;
  const cornerDots = [
    { cx: x - t / 2, cy: y - t / 2 },
    { cx: x + width + t / 2, cy: y - t / 2 },
    { cx: x - t / 2, cy: y + height + t / 2 },
    { cx: x + width + t / 2, cy: y + height + t / 2 },
  ];

  return (
    <g>
      {/* Warm ochre woven base ribbon */}
      <rect
        x={x - t / 2}
        y={y - t / 2}
        width={width + t}
        height={height + t}
        rx={3}
        fill={OCHRE_PALE}
        stroke={TERRACOTTA}
        strokeWidth={0.95}
      />
      {/* Woven terracotta stitch dashes */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={2}
        fill="none"
        stroke={TERRACOTTA}
        strokeWidth={t - 1.4}
        strokeDasharray="7 5"
      />
      {/* Crisp white inner grid background for high letter legibility */}
      <rect
        x={x + t / 2}
        y={y + t / 2}
        width={width - t}
        height={height - t}
        rx={1.5}
        fill="#FFFFFF"
        stroke={TERRACOTTA_DEEP}
        strokeWidth={0.8}
      />
      {/* Corner sage & terracotta bead dots */}
      {cornerDots.map((pt, idx) => (
        <g key={idx}>
          <circle cx={pt.cx} cy={pt.cy} r={3.6} fill={SAND_LIGHT} stroke={TERRACOTTA} strokeWidth={0.9} />
          <circle cx={pt.cx} cy={pt.cy} r={1.6} fill={SAGE} />
        </g>
      ))}
    </g>
  );
}

/* --- Botanical Boho Vignettes (Pure Flat SVG Primitives) --- */

function BohoRainbowArch({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Outer terracotta arch */}
      <path d="M -21 0 L -21 -12 A 21 21 0 0 1 21 -12 L 21 0" fill="none" stroke={TERRACOTTA} strokeWidth={5.2} strokeLinecap="round" />
      {/* Middle ochre arch */}
      <path d="M -14 0 L -14 -12 A 14 14 0 0 1 14 -12 L 14 0" fill="none" stroke={OCHRE} strokeWidth={4.6} strokeLinecap="round" />
      {/* Inner sage arch */}
      <path d="M -7.5 0 L -7.5 -12 A 7.5 7.5 0 0 1 7.5 -12 L 7.5 0" fill="none" stroke={SAGE} strokeWidth={4} strokeLinecap="round" />
      {/* Tiny terracotta dot in center */}
      <circle cx={0} cy={-4.5} r={2.2} fill={BLUSH} stroke={ESPRESSO} strokeWidth={0.7} />
    </g>
  );
}

function BohoSunVignette({ x, y }: { x: number; y: number }) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <g transform={`translate(${x}, ${y - 18})`}>
      {rays.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const innerR = 11;
        const outerR = deg % 60 === 0 ? 17.5 : 14.5;
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * innerR}
            y1={Math.sin(rad) * innerR}
            x2={Math.cos(rad) * outerR}
            y2={Math.sin(rad) * outerR}
            stroke={deg % 60 === 0 ? TERRACOTTA : OCHRE}
            strokeWidth={1.35}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={0} cy={0} r={9} fill={OCHRE} stroke={ESPRESSO} strokeWidth={1.05} />
      <circle cx={0} cy={0} r={5.2} fill={OCHRE_PALE} />
    </g>
  );
}

function BohoCrescentVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y - 18})`}>
      {/* Sculpted crescent moon */}
      <path
        d="M 5 -15 A 15 15 0 1 0 5 15 A 11.2 11.2 0 1 1 5 -15 Z"
        fill={OCHRE}
        stroke={ESPRESSO}
        strokeWidth={1.05}
        strokeLinejoin="round"
      />
      {/* Hanging star thread */}
      <line x1={3.5} y1={-4} x2={3.5} y2={6} stroke={TERRACOTTA} strokeWidth={0.9} />
      <BohoSparkle cx={3.5} cy={9.5} r={4.2} color={TERRACOTTA} />
      <circle cx={-12} cy={-12} r={1.6} fill={SAGE} />
    </g>
  );
}

function CeramicBudVase({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Dried botanical stem */}
      <path d="M 0 -22 C -2 -30, -5 -36, -6 -41" fill="none" stroke={SAGE} strokeWidth={1.2} strokeLinecap="round" />
      <path d="M 0 -22 C 3 -29, 7 -34, 9 -38" fill="none" stroke={OCHRE} strokeWidth={1.15} strokeLinecap="round" />
      <ellipse cx={-7} cy={-34} rx={4.2} ry={2.2} transform="rotate(-35 -7 -34)" fill={SAGE} stroke={ESPRESSO} strokeWidth={0.55} />
      <ellipse cx={-2} cy={-38} rx={3.8} ry={2} transform="rotate(28 -2 -38)" fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.55} />
      <circle cx={9} cy={-38.5} r={2.8} fill={OCHRE} stroke={ESPRESSO} strokeWidth={0.6} />
      <circle cx={6} cy={-32} r={2.2} fill={TERRACOTTA} />
      {/* Minimalist terracotta vase */}
      <path
        d="M -4.5 -22 L 4.5 -22 L 4 -17 C 11 -14, 12 -5, 8 0 L -8 0 C -12 -5, -11 -14, -4 -17 Z"
        fill={TERRACOTTA}
        stroke={ESPRESSO}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Cream glaze band */}
      <path d="M -9.2 -8 Q 0 -6 9.2 -8" fill="none" stroke={SAND_LIGHT} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function BotanicalLeafCluster({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d="M 0 0 C -1 -12, -2 -24, 0 -35" fill="none" stroke={ESPRESSO} strokeWidth={1.1} strokeLinecap="round" />
      <ellipse cx={-7.5} cy={-10} rx={6.5} ry={3.4} transform="rotate(-32 -7.5 -10)" fill={SAGE} stroke={ESPRESSO} strokeWidth={0.8} />
      <ellipse cx={7.5} cy={-14} rx={6.5} ry={3.4} transform="rotate(32 7.5 -14)" fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.8} />
      <ellipse cx={-7} cy={-23} rx={5.8} ry={3} transform="rotate(-30 -7 -23)" fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.8} />
      <ellipse cx={6.5} cy={-26} rx={5.4} ry={2.8} transform="rotate(28 6.5 -26)" fill={SAGE} stroke={ESPRESSO} strokeWidth={0.8} />
      <ellipse cx={0} cy={-35} rx={3.4} ry={5.5} fill={TERRACOTTA} stroke={ESPRESSO} strokeWidth={0.8} />
    </g>
  );
}

function PottedPlantVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Arching leaves */}
      <path d="M 0 -17 C -8 -28, -17 -32, -19 -41 C -10 -38, -4 -29, 0 -17 Z" fill={SAGE} stroke={ESPRESSO} strokeWidth={0.95} strokeLinejoin="round" />
      <path d="M 0 -17 C 8 -28, 17 -32, 19 -41 C 10 -38, 4 -29, 0 -17 Z" fill={SAGE} stroke={ESPRESSO} strokeWidth={0.95} strokeLinejoin="round" />
      <path d="M 0 -17 C -4 -31, -3 -40, 0 -48 C 3 -40, 4 -31, 0 -17 Z" fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.95} strokeLinejoin="round" />
      <path d="M 0 -17 C -12 -22, -20 -20, -24 -25 C -16 -27, -7 -24, 0 -17 Z" fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.85} strokeLinejoin="round" />
      <path d="M 0 -17 C 12 -22, 20 -20, 24 -25 C 16 -27, 7 -24, 0 -17 Z" fill={SAGE_LIGHT} stroke={ESPRESSO} strokeWidth={0.85} strokeLinejoin="round" />
      {/* Terracotta pot */}
      <path
        d="M -13 -16 L 13 -16 L 10 0 L -10 0 Z"
        fill={TERRACOTTA}
        stroke={ESPRESSO}
        strokeWidth={1.15}
        strokeLinejoin="round"
      />
      <rect x={-14.5} y={-20} width={29} height={4.5} rx={1.6} fill={BLUSH} stroke={ESPRESSO} strokeWidth={1.1} />
      {/* Simple geometric pot stripe */}
      <path d="M -11 -8 L -5.5 -11 L 0 -8 L 5.5 -11 L 11 -8" fill="none" stroke={SAND_LIGHT} strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function PampasArchVaseVignette({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Decorative soft sand arch backdrop */}
      <path
        d="M -17 0 L -17 -28 A 17 17 0 0 1 17 -28 L 17 0 Z"
        fill={OCHRE_PALE}
        stroke={TERRACOTTA}
        strokeWidth={0.85}
      />
      {/* Dried pampas stems */}
      <line x1={-2} y1={-19} x2={-8} y2={-42} stroke={ESPRESSO} strokeWidth={1} strokeLinecap="round" />
      <line x1={2} y1={-19} x2={7} y2={-40} stroke={ESPRESSO} strokeWidth={1} strokeLinecap="round" />
      <ellipse cx={-8.5} cy={-38} rx={3.6} ry={7.2} transform="rotate(-14 -8.5 -38)" fill={BLUSH} stroke={ESPRESSO} strokeWidth={0.75} />
      <ellipse cx={7.5} cy={-36} rx={3.2} ry={6.5} transform="rotate(14 7.5 -36)" fill={OCHRE} stroke={ESPRESSO} strokeWidth={0.75} />
      <ellipse cx={0} cy={-34} rx={2.8} ry={5.5} fill={SAGE} stroke={ESPRESSO} strokeWidth={0.7} />
      {/* Cream sculpted ceramic jug */}
      <path
        d="M -5 -20 L 5 -20 L 4.5 -15 C 12 -13, 13 -4, 9 0 L -9 0 C -13 -4, -12 -13, -4.5 -15 Z"
        fill={SAND_LIGHT}
        stroke={ESPRESSO}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {/* Subtle jug handle */}
      <path d="M 8 -14 C 14 -14, 14 -6, 9 -6" fill="none" stroke={ESPRESSO} strokeWidth={1.1} strokeLinecap="round" />
      {/* Terracotta arch dot detail */}
      <circle cx={0} cy={-7.5} r={3} fill={TERRACOTTA} />
    </g>
  );
}

export function ModernWarmFooterMotif({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <BohoSparkle cx={-54} cy={0} r={4} color={OCHRE} />
      <BohoSparkle cx={-28} cy={0} r={5.4} color={TERRACOTTA} />
      <BohoSparkle cx={28} cy={0} r={5.4} color={TERRACOTTA} />
      <BohoSparkle cx={54} cy={0} r={4} color={OCHRE} />

      {/* Centered mini boho sunburst arch with twin sage leaves */}
      <ellipse cx={-13} cy={2} rx={4.5} ry={2.2} transform="rotate(-18 -13 2)" fill={SAGE} />
      <ellipse cx={13} cy={2} rx={4.5} ry={2.2} transform="rotate(18 13 2)" fill={SAGE} />
      <path d="M -8 4 A 8 8 0 0 1 8 4 Z" fill={TERRACOTTA} />
      <path d="M -4.2 4 A 4.2 4.2 0 0 1 4.2 4 Z" fill={OCHRE_PALE} />
      <line x1={-11} y1={4} x2={11} y2={4} stroke={ESPRESSO} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  );
}

export function ModernWarmPuzzleDecorations({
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
  const charBaseY = gridY - 5;
  const leftMarginMidX = (innerX + gridX) / 2;
  const rightMarginMidX = (gridX + gridSizePt + rightEdge) / 2;
  const gridMidY = gridY + gridSizePt * 0.5;
  const gridBottomY = gridY + gridSizePt;

  return (
    <g>
      {/* Top center rising sun crown */}
      <ModernWarmTopCrown cx={centerX} cy={innerY + 18} />

      {/* 5 boho artisan vignettes perched cleanly above the letter grid */}
      <g transform={`translate(${gridX + gridSizePt * 0.10}, ${charBaseY}) scale(0.86)`}>
        <BohoRainbowArch x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.30}, ${charBaseY}) scale(0.86)`}>
        <BohoSunVignette x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.51}, ${charBaseY}) scale(0.86)`}>
        <BohoCrescentVignette x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.72}, ${charBaseY}) scale(0.86)`}>
        <CeramicBudVase x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.91}, ${charBaseY}) scale(0.88)`}>
        <BotanicalLeafCluster x={0} y={0} />
      </g>

      {/* Subtle sparkles tucked above vignettes */}
      <BohoSparkle cx={gridX + gridSizePt * 0.20} cy={charBaseY - 30} r={4.5} color={OCHRE} />
      <BohoSparkle cx={gridX + gridSizePt * 0.62} cy={charBaseY - 31} r={4.2} color={TERRACOTTA} />

      {/* Left margin celestial & botanical accents */}
      <MiniCrescent cx={leftMarginMidX - 6} cy={gridY + 16} r={5.8} color={OCHRE} />
      <BohoSparkle cx={leftMarginMidX + 12} cy={gridY + 56} r={5.2} color={TERRACOTTA} />
      <circle cx={leftMarginMidX - 8} cy={gridY + 92} r={3} fill={SAGE_LIGHT} />
      <BohoSparkle cx={leftMarginMidX + 4} cy={gridMidY + 12} r={5.4} color={OCHRE} />
      <MiniCrescent cx={leftMarginMidX - 6} cy={gridMidY + 54} r={4.6} color={SAGE} />

      {/* Right margin celestial & botanical accents */}
      <BohoSparkle cx={rightMarginMidX + 4} cy={gridY + 12} r={5.4} color={OCHRE} />
      <MiniCrescent cx={rightMarginMidX - 6} cy={gridY + 52} r={5.6} color={TERRACOTTA} />
      <circle cx={rightMarginMidX + 10} cy={gridY + 92} r={3} fill={OCHRE} />
      <BohoSparkle cx={rightMarginMidX - 4} cy={gridMidY + 16} r={5.2} color={SAGE} />
      <circle cx={rightMarginMidX + 8} cy={gridMidY + 54} r={2.8} fill={TERRACOTTA} />

      {/* Potted plant (bottom-left) & pampas ceramic arch vase (bottom-right) */}
      <g transform={`translate(${leftMarginMidX + 2}, ${gridBottomY + 2}) scale(0.9)`}>
        <PottedPlantVignette x={0} y={0} />
      </g>
      <g transform={`translate(${rightMarginMidX - 2}, ${gridBottomY + 2}) scale(0.9)`}>
        <PampasArchVaseVignette x={0} y={0} />
      </g>
    </g>
  );
}
