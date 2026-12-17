import React from 'react';

/**
 * 100% pure inline-attribute SVG vector artwork for the Festive Holiday theme.
 * Strictly flat fills and strokes only — no <filter>, no gradients, no <foreignObject>,
 * and no Tailwind utility classes inside <svg> so svg2pdf.js exports match 1:1.
 */

const EVERGREEN = '#1D5B44';
const EVERGREEN_LIGHT = '#2D7358';
const CRANBERRY = '#A81C2E';
const CRANBERRY_BRIGHT = '#C82337';
const ICE_BLUE = '#4E7D98';
const ICE_BLUE_SOFT = '#6996B0';
const GOLD = '#C99B3B';
const OUTLINE = '#2D2420';
const SKIN = '#F6CEAE';
const CHEEK = '#E79A9A';
const GINGER = '#B86E39';
const REINDEER_BROWN = '#A6693B';
const REINDEER_BELLY = '#E4C49E';

export function SnowflakeVector({
  cx,
  cy,
  r,
  color = ICE_BLUE,
  strokeWidth = 1.05,
}: {
  cx: number;
  cy: number;
  r: number;
  color?: string;
  strokeWidth?: number;
}) {
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {angles.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x2 = Math.cos(rad) * r;
        const y2 = Math.sin(rad) * r;
        const midX = Math.cos(rad) * (r * 0.62);
        const midY = Math.sin(rad) * (r * 0.62);
        const branchLen = r * 0.34;
        const leftRad = ((deg - 42) * Math.PI) / 180;
        const rightRad = ((deg + 42) * Math.PI) / 180;
        return (
          <g key={deg}>
            <line
              x1={0}
              y1={0}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            <line
              x1={midX}
              y1={midY}
              x2={midX + Math.cos(leftRad) * branchLen}
              y2={midY + Math.sin(leftRad) * branchLen}
              stroke={color}
              strokeWidth={strokeWidth * 0.85}
              strokeLinecap="round"
            />
            <line
              x1={midX}
              y1={midY}
              x2={midX + Math.cos(rightRad) * branchLen}
              y2={midY + Math.sin(rightRad) * branchLen}
              stroke={color}
              strokeWidth={strokeWidth * 0.85}
              strokeLinecap="round"
            />
          </g>
        );
      })}
      <circle cx={0} cy={0} r={Math.max(1.1, r * 0.14)} fill="#FFFFFF" stroke={color} strokeWidth={strokeWidth * 0.85} />
    </g>
  );
}

export function OrnamentVector({
  cx,
  cy,
  r = 7.5,
  color = CRANBERRY,
}: {
  cx: number;
  cy: number;
  r?: number;
  color?: string;
}) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle
        cx={0}
        cy={-r - 2.4}
        r={1.6}
        fill="none"
        stroke={GOLD}
        strokeWidth={1}
      />
      <rect
        x={-2.3}
        y={-r - 1.2}
        width={4.6}
        height={2.6}
        rx={0.7}
        fill={GOLD}
        stroke={OUTLINE}
        strokeWidth={0.5}
      />
      <circle cx={0} cy={0} r={r} fill={color} stroke={OUTLINE} strokeWidth={0.65} />
      <line
        x1={-r + 1.2}
        y1={0.5}
        x2={r - 1.2}
        y2={0.5}
        stroke="#FFFFFF"
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <circle cx={-r * 0.34} cy={-r * 0.34} r={r * 0.18} fill="#FFFFFF" opacity={0.45} />
    </g>
  );
}

function PineBranchHorizontal({
  xStart,
  y,
  length,
  direction,
}: {
  xStart: number;
  y: number;
  length: number;
  direction: 1 | -1;
}) {
  const needleCount = Math.max(10, Math.floor(length / 5.4));
  const needles: React.ReactNode[] = [];
  for (let i = 1; i <= needleCount; i += 1) {
    const t = i / needleCount;
    const bx = xStart + direction * (t * length);
    const needleLen = (1 - t * 0.35) * 8.2;
    const tipX = bx + direction * 3.8;
    needles.push(
      <g key={i}>
        <line
          x1={bx}
          y1={y}
          x2={tipX}
          y2={y - needleLen}
          stroke={EVERGREEN}
          strokeWidth={0.95}
          strokeLinecap="round"
        />
        <line
          x1={bx}
          y1={y}
          x2={tipX}
          y2={y + needleLen}
          stroke={EVERGREEN_LIGHT}
          strokeWidth={0.95}
          strokeLinecap="round"
        />
      </g>
    );
  }
  return (
    <g>
      <line
        x1={xStart}
        y1={y}
        x2={xStart + direction * length}
        y2={y}
        stroke={EVERGREEN}
        strokeWidth={1.25}
        strokeLinecap="round"
      />
      {needles}
    </g>
  );
}

function PineBranchVertical({
  x,
  yStart,
  length,
  direction,
}: {
  x: number;
  yStart: number;
  length: number;
  direction: 1 | -1;
}) {
  const needleCount = Math.max(10, Math.floor(length / 5.4));
  const needles: React.ReactNode[] = [];
  for (let i = 1; i <= needleCount; i += 1) {
    const t = i / needleCount;
    const by = yStart + direction * (t * length);
    const needleLen = (1 - t * 0.35) * 8.2;
    const tipY = by + direction * 3.8;
    needles.push(
      <g key={i}>
        <line
          x1={x}
          y1={by}
          x2={x - needleLen}
          y2={tipY}
          stroke={EVERGREEN}
          strokeWidth={0.95}
          strokeLinecap="round"
        />
        <line
          x1={x}
          y1={by}
          x2={x + needleLen}
          y2={tipY}
          stroke={EVERGREEN_LIGHT}
          strokeWidth={0.95}
          strokeLinecap="round"
        />
      </g>
    );
  }
  return (
    <g>
      <line
        x1={x}
        y1={yStart}
        x2={x}
        y2={yStart + direction * length}
        stroke={EVERGREEN}
        strokeWidth={1.25}
        strokeLinecap="round"
      />
      {needles}
    </g>
  );
}

function BerryCluster({ cx, cy }: { cx: number; cy: number }) {
  const berries = [
    { dx: 0, dy: 0, r: 4.1 },
    { dx: 7.4, dy: -1.8, r: 3.6 },
    { dx: -1.6, dy: 7.4, r: 3.6 },
  ];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {berries.map((b, idx) => (
        <g key={idx}>
          <circle cx={b.dx} cy={b.dy} r={b.r} fill={CRANBERRY} stroke="#6E101C" strokeWidth={0.55} />
          <circle cx={b.dx - 1.1} cy={b.dy - 1.1} r={1} fill="#FFFFFF" opacity={0.55} />
        </g>
      ))}
    </g>
  );
}

export function FestiveCornerFrame({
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
  const hLen = compact ? 84 : 112;
  const vLen = compact ? 82 : 108;
  const inset = 9;
  const leftX = innerX + inset;
  const rightX = innerX + innerW - inset;
  const topY = innerY + inset;
  const botY = innerY + innerH - inset;

  return (
    <g>
      {/* Crisp evergreen outer border */}
      <rect
        x={innerX}
        y={innerY}
        width={innerW}
        height={innerH}
        fill="none"
        stroke={EVERGREEN}
        strokeWidth={0.9}
      />

      {/* Top-Left corner pine boughs */}
      <PineBranchHorizontal xStart={leftX + 4} y={topY} length={hLen} direction={1} />
      <PineBranchVertical x={leftX} yStart={topY + 4} length={vLen} direction={1} />
      <BerryCluster cx={leftX + 2} cy={topY + 2} />

      {/* Top-Right corner pine boughs */}
      <PineBranchHorizontal xStart={rightX - 4} y={topY} length={hLen} direction={-1} />
      <PineBranchVertical x={rightX} yStart={topY + 4} length={vLen} direction={1} />
      <g transform={`translate(${rightX - 2}, ${topY + 2}) scale(-1, 1)`}>
        <BerryCluster cx={0} cy={0} />
      </g>

      {/* Bottom-Left corner pine boughs */}
      <PineBranchHorizontal xStart={leftX + 4} y={botY} length={hLen} direction={1} />
      <PineBranchVertical x={leftX} yStart={botY - 4} length={vLen} direction={-1} />
      <g transform={`translate(${leftX + 2}, ${botY - 2}) scale(1, -1)`}>
        <BerryCluster cx={0} cy={0} />
      </g>

      {/* Bottom-Right corner pine boughs */}
      <PineBranchHorizontal xStart={rightX - 4} y={botY} length={hLen} direction={-1} />
      <PineBranchVertical x={rightX} yStart={botY - 4} length={vLen} direction={-1} />
      <g transform={`translate(${rightX - 2}, ${botY - 2}) scale(-1, -1)`}>
        <BerryCluster cx={0} cy={0} />
      </g>
    </g>
  );
}

export function HollyDivider({ cx, cy, halfWidth = 98 }: { cx: number; cy: number; halfWidth?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <line x1={-halfWidth} y1={0} x2={-18} y2={0} stroke={EVERGREEN} strokeWidth={0.8} />
      <line x1={18} y1={0} x2={halfWidth} y2={0} stroke={EVERGREEN} strokeWidth={0.8} />
      <circle cx={-halfWidth - 4} cy={0} r={1.6} fill={EVERGREEN} />
      <circle cx={halfWidth + 4} cy={0} r={1.6} fill={EVERGREEN} />
      {/* Left holly leaf */}
      <path
        d="M -2 0 C -6 -5, -13 -4, -15 0 C -13 4, -6 5, -2 0 Z"
        fill={EVERGREEN}
      />
      {/* Right holly leaf */}
      <path
        d="M 2 0 C 6 -5, 13 -4, 15 0 C 13 4, 6 5, 2 0 Z"
        fill={EVERGREEN}
      />
      {/* Center berries */}
      <circle cx={-2.2} cy={0.8} r={2.6} fill={CRANBERRY} />
      <circle cx={2.2} cy={0.8} r={2.6} fill={CRANBERRY} />
      <circle cx={0} cy={-1.8} r={2.3} fill={CRANBERRY_BRIGHT} />
    </g>
  );
}

export function FooterGiftMotif({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <SnowflakeVector cx={-56} cy={0} r={4.5} color={ICE_BLUE_SOFT} strokeWidth={0.75} />
      <SnowflakeVector cx={-28} cy={0} r={7.5} color={ICE_BLUE} strokeWidth={0.9} />
      <SnowflakeVector cx={28} cy={0} r={7.5} color={ICE_BLUE} strokeWidth={0.9} />
      <SnowflakeVector cx={56} cy={0} r={4.5} color={ICE_BLUE_SOFT} strokeWidth={0.75} />
      {/* Miniature outlined red gift box */}
      <rect
        x={-8.5}
        y={-6.5}
        width={17}
        height={14}
        rx={1}
        fill="#FFFFFF"
        stroke={CRANBERRY}
        strokeWidth={1.15}
      />
      <line x1={0} y1={-6.5} x2={0} y2={7.5} stroke={CRANBERRY} strokeWidth={1.15} />
      <line x1={-8.5} y1={-1.5} x2={8.5} y2={-1.5} stroke={CRANBERRY} strokeWidth={1.15} />
      <path
        d="M 0 -6.5 C -4.5 -12, -8 -8.5, -2.5 -6.5 M 0 -6.5 C 4.5 -12, 8 -8.5, 2.5 -6.5"
        fill="none"
        stroke={CRANBERRY}
        strokeWidth={1.1}
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Candy-cane alternating red & white vector border around the letter grid
 */
export function CandyCaneBorder({
  x,
  y,
  width,
  height,
  thickness = 4.2,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  thickness?: number;
}) {
  return (
    <g>
      {/* Crisp white base ribbon */}
      <rect
        x={x - thickness / 2}
        y={y - thickness / 2}
        width={width + thickness}
        height={height + thickness}
        fill="#FFFFFF"
        stroke={CRANBERRY}
        strokeWidth={0.75}
      />
      {/* Red candy-cane dash band */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="none"
        stroke={CRANBERRY_BRIGHT}
        strokeWidth={thickness - 1.2}
        strokeDasharray="6.5 6.5"
      />
      {/* Inner crisp grid border */}
      <rect
        x={x + thickness / 2}
        y={y + thickness / 2}
        width={width - thickness}
        height={height - thickness}
        fill="#FFFFFF"
        stroke={CRANBERRY}
        strokeWidth={0.75}
      />
    </g>
  );
}

/**
 * Pure vector holiday characters perched cleanly above and beside the letter grid
 */
function ElfCharacter({
  x,
  y,
  variant,
}: {
  x: number;
  y: number;
  variant: 'green-wave' | 'red-gift';
}) {
  const hatColor = variant === 'green-wave' ? CRANBERRY_BRIGHT : EVERGREEN_LIGHT;
  const tunicColor = variant === 'green-wave' ? EVERGREEN_LIGHT : CRANBERRY_BRIGHT;
  const shoeColor = variant === 'green-wave' ? CRANBERRY : EVERGREEN;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Ears */}
      <polygon points="-14,-28 -21,-31 -14,-23" fill={SKIN} stroke={OUTLINE} strokeWidth={1.1} strokeLinejoin="round" />
      <polygon points="14,-28 21,-31 14,-23" fill={SKIN} stroke={OUTLINE} strokeWidth={1.1} strokeLinejoin="round" />
      {/* Legs & shoes */}
      <rect x={-9} y={-8} width={6} height={7} fill={CRANBERRY} stroke={OUTLINE} strokeWidth={1.1} />
      <rect x={3} y={-8} width={6} height={7} fill={EVERGREEN} stroke={OUTLINE} strokeWidth={1.1} />
      <ellipse cx={-10} cy={-1.5} rx={6.5} ry={3.2} fill={shoeColor} stroke={OUTLINE} strokeWidth={1.1} />
      <ellipse cx={10} cy={-1.5} rx={6.5} ry={3.2} fill={shoeColor} stroke={OUTLINE} strokeWidth={1.1} />
      {/* Tunic body */}
      <path
        d="M -12 -18 L 12 -18 L 14 -6 L -14 -6 Z"
        fill={tunicColor}
        stroke={OUTLINE}
        strokeWidth={1.15}
        strokeLinejoin="round"
      />
      {/* Collar zig-zag */}
      <polygon
        points="-11,-18 -6,-13 0,-18 6,-13 11,-18"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      {/* Belt */}
      <rect x={-13} y={-11.5} width={26} height={3.5} fill={OUTLINE} />
      <rect x={-2.8} y={-12} width={5.6} height={4.5} rx={0.6} fill={GOLD} stroke={OUTLINE} strokeWidth={0.7} />
      {/* Arms */}
      {variant === 'green-wave' ? (
        <>
          <path d="M -12 -16 L -20 -25" stroke={tunicColor} strokeWidth={5} strokeLinecap="round" />
          <path d="M -12 -16 L -20 -25" stroke={OUTLINE} strokeWidth={1.1} strokeLinecap="round" />
          <circle cx={-20} cy={-26} r={3.2} fill={SKIN} stroke={OUTLINE} strokeWidth={1} />
          <path d="M 12 -16 L 18 -11" stroke={tunicColor} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={18} cy={-10} r={2.8} fill={SKIN} stroke={OUTLINE} strokeWidth={1} />
        </>
      ) : (
        <>
          {/* Holding a small wrapped gift */}
          <rect x={-7} y={-16} width={14} height={11} rx={1.2} fill="#F4D37B" stroke={OUTLINE} strokeWidth={1.1} />
          <line x1={0} y1={-16} x2={0} y2={-5} stroke={CRANBERRY} strokeWidth={2.2} />
          <line x1={-7} y1={-10.5} x2={7} y2={-10.5} stroke={CRANBERRY} strokeWidth={2.2} />
          <circle cx={-8.5} cy={-11} r={2.8} fill={SKIN} stroke={OUTLINE} strokeWidth={1} />
          <circle cx={8.5} cy={-11} r={2.8} fill={SKIN} stroke={OUTLINE} strokeWidth={1} />
        </>
      )}
      {/* Head */}
      <ellipse cx={0} cy={-28} rx={13.5} ry={11.5} fill={SKIN} stroke={OUTLINE} strokeWidth={1.2} />
      {/* Hair fringe */}
      <path d="M -12 -33 Q -5 -29 0 -33 Q 5 -29 12 -33 L 11 -37 L -11 -37 Z" fill="#6E462C" stroke={OUTLINE} strokeWidth={0.9} />
      {/* Hat */}
      <path
        d="M -14 -34 C -12 -49, 8 -52, 18 -41 C 14 -36, 12 -35, 13 -34 Z"
        fill={hatColor}
        stroke={OUTLINE}
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <rect x={-14.5} y={-36.5} width={29} height={4.6} rx={2.2} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={1.1} />
      <circle cx={19} cy={-40.5} r={3.6} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={1.1} />
      {/* Face */}
      <circle cx={-4.8} cy={-27.5} r={1.55} fill={OUTLINE} />
      <circle cx={4.8} cy={-27.5} r={1.55} fill={OUTLINE} />
      <ellipse cx={-8.5} cy={-24.5} rx={2.4} ry={1.4} fill={CHEEK} />
      <ellipse cx={8.5} cy={-24.5} rx={2.4} ry={1.4} fill={CHEEK} />
      <path d="M -3.5 -23.5 Q 0 -20 3.5 -23.5" fill="none" stroke={OUTLINE} strokeWidth={1.2} strokeLinecap="round" />
    </g>
  );
}

function CandyCaneCharacter({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Hooked cane body */}
      <path
        d="M -11 -34 C -11 -46, 8 -46, 8 -34 L 8 -1"
        fill="none"
        stroke={OUTLINE}
        strokeWidth={11.5}
        strokeLinecap="round"
      />
      <path
        d="M -11 -34 C -11 -46, 8 -46, 8 -34 L 8 -1"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={8.8}
        strokeLinecap="round"
      />
      <path
        d="M -11 -34 C -11 -46, 8 -46, 8 -34 L 8 -1"
        fill="none"
        stroke={CRANBERRY_BRIGHT}
        strokeWidth={8.6}
        strokeDasharray="6 6.5"
        strokeLinecap="butt"
      />
      {/* Green festive bow */}
      <g transform="translate(8, -19)">
        <polygon points="0,0 -11,-6 -11,6" fill={EVERGREEN_LIGHT} stroke={OUTLINE} strokeWidth={1.1} strokeLinejoin="round" />
        <polygon points="0,0 11,-6 11,6" fill={EVERGREEN_LIGHT} stroke={OUTLINE} strokeWidth={1.1} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={3.2} fill={EVERGREEN} stroke={OUTLINE} strokeWidth={1} />
      </g>
    </g>
  );
}

function PenguinCharacter({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Orange feet */}
      <ellipse cx={-7} cy={-2} rx={5.8} ry={2.8} fill="#E69B38" stroke={OUTLINE} strokeWidth={1.1} />
      <ellipse cx={7} cy={-2} rx={5.8} ry={2.8} fill="#E69B38" stroke={OUTLINE} strokeWidth={1.1} />
      {/* Flippers */}
      <ellipse cx={-16} cy={-16} rx={4.5} ry={10} transform="rotate(18 -16 -16)" fill="#2F3B47" stroke={OUTLINE} strokeWidth={1.15} />
      <ellipse cx={16} cy={-16} rx={4.5} ry={10} transform="rotate(-18 16 -16)" fill="#2F3B47" stroke={OUTLINE} strokeWidth={1.15} />
      {/* Body */}
      <ellipse cx={0} cy={-19} rx={15.5} ry={17.5} fill="#2F3B47" stroke={OUTLINE} strokeWidth={1.25} />
      {/* White belly & face */}
      <ellipse cx={0} cy={-15} rx={11} ry={12.5} fill="#FFFFFF" />
      <ellipse cx={0} cy={-27.5} rx={10.5} ry={8.2} fill="#FFFFFF" />
      {/* Cozy green scarf */}
      <rect x={-12} y={-20.5} width={24} height={5} rx={2.4} fill={EVERGREEN_LIGHT} stroke={OUTLINE} strokeWidth={1.05} />
      <rect x={5} y={-17.5} width={5.5} height={11} rx={1.8} fill={EVERGREEN_LIGHT} stroke={OUTLINE} strokeWidth={1.05} />
      {/* Red winter beanie */}
      <path d="M -12 -33 C -10 -44, 10 -44, 12 -33 Z" fill={CRANBERRY_BRIGHT} stroke={OUTLINE} strokeWidth={1.15} />
      <rect x={-13} y={-35.5} width={26} height={4.4} rx={2.2} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={1.05} />
      <circle cx={0} cy={-43.5} r={3.6} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={1.05} />
      {/* Happy closed eyes & orange beak */}
      <path d="M -6.5 -28.5 Q -4.5 -31 -2.5 -28.5" fill="none" stroke={OUTLINE} strokeWidth={1.3} strokeLinecap="round" />
      <path d="M 2.5 -28.5 Q 4.5 -31 6.5 -28.5" fill="none" stroke={OUTLINE} strokeWidth={1.3} strokeLinecap="round" />
      <polygon points="-3.6,-25.5 3.6,-25.5 0,-21.5" fill="#EB9B34" stroke={OUTLINE} strokeWidth={0.9} strokeLinejoin="round" />
    </g>
  );
}

function GingerbreadCharacter({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Arms */}
      <line x1={-17} y1={-19} x2={17} y2={-19} stroke={OUTLINE} strokeWidth={9.5} strokeLinecap="round" />
      <line x1={-17} y1={-19} x2={17} y2={-19} stroke={GINGER} strokeWidth={7} strokeLinecap="round" />
      {/* Legs */}
      <line x1={-6.5} y1={-12} x2={-9.5} y2={-3} stroke={OUTLINE} strokeWidth={9.5} strokeLinecap="round" />
      <line x1={-6.5} y1={-12} x2={-9.5} y2={-3} stroke={GINGER} strokeWidth={7} strokeLinecap="round" />
      <line x1={6.5} y1={-12} x2={9.5} y2={-3} stroke={OUTLINE} strokeWidth={9.5} strokeLinecap="round" />
      <line x1={6.5} y1={-12} x2={9.5} y2={-3} stroke={GINGER} strokeWidth={7} strokeLinecap="round" />
      {/* Torso */}
      <rect x={-9.5} y={-24} width={19} height={16} rx={6} fill={GINGER} stroke={OUTLINE} strokeWidth={1.2} />
      {/* Head */}
      <circle cx={0} cy={-30} r={10.5} fill={GINGER} stroke={OUTLINE} strokeWidth={1.2} />
      {/* Icing cuffs */}
      <line x1={-15.5} y1={-21.5} x2={-15.5} y2={-16.5} stroke="#FFFFFF" strokeWidth={1.6} strokeLinecap="round" />
      <line x1={15.5} y1={-21.5} x2={15.5} y2={-16.5} stroke="#FFFFFF" strokeWidth={1.6} strokeLinecap="round" />
      {/* Red bow tie & icing buttons */}
      <polygon points="0,-20.5 -5,-23 -5,-18" fill={CRANBERRY_BRIGHT} stroke={OUTLINE} strokeWidth={0.75} />
      <polygon points="0,-20.5 5,-23 5,-18" fill={CRANBERRY_BRIGHT} stroke={OUTLINE} strokeWidth={0.75} />
      <circle cx={0} cy={-15} r={1.7} fill={EVERGREEN_LIGHT} />
      <circle cx={0} cy={-10.5} r={1.7} fill={CRANBERRY_BRIGHT} />
      {/* Face */}
      <circle cx={-3.6} cy={-31} r={1.5} fill={OUTLINE} />
      <circle cx={3.6} cy={-31} r={1.5} fill={OUTLINE} />
      <path d="M -4 -26.5 Q 0 -23.5 4 -26.5" fill="none" stroke="#FFFFFF" strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
}

function SnowmanCharacter({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Twig arms */}
      <line x1={-11} y1={-26} x2={-23} y2={-32} stroke="#734A2D" strokeWidth={1.6} strokeLinecap="round" />
      <line x1={-19} y1={-30} x2={-22} y2={-35} stroke="#734A2D" strokeWidth={1.2} strokeLinecap="round" />
      <line x1={11} y1={-26} x2={23} y2={-32} stroke="#734A2D" strokeWidth={1.6} strokeLinecap="round" />
      <line x1={19} y1={-30} x2={22} y2={-35} stroke="#734A2D" strokeWidth={1.2} strokeLinecap="round" />
      {/* Snowballs */}
      <circle cx={0} cy={-13} r={14.5} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={1.25} />
      <circle cx={0} cy={-34} r={11} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={1.25} />
      {/* Coal buttons */}
      <circle cx={0} cy={-18} r={1.5} fill={OUTLINE} />
      <circle cx={0} cy={-12} r={1.5} fill={OUTLINE} />
      <circle cx={0} cy={-6} r={1.5} fill={OUTLINE} />
      {/* Red scarf */}
      <rect x={-10} y={-26.5} width={20} height={4.5} rx={2} fill={CRANBERRY_BRIGHT} stroke={OUTLINE} strokeWidth={1} />
      <rect x={4} y={-24} width={4.8} height={10} rx={1.6} fill={CRANBERRY_BRIGHT} stroke={OUTLINE} strokeWidth={1} />
      {/* Green top hat */}
      <rect x={-12} y={-44.5} width={24} height={3} rx={1.2} fill={EVERGREEN} stroke={OUTLINE} strokeWidth={1} />
      <rect x={-8.5} y={-55.5} width={17} height={11.5} rx={1.2} fill={EVERGREEN} stroke={OUTLINE} strokeWidth={1.1} />
      <rect x={-8.5} y={-47.5} width={17} height={3} fill={CRANBERRY_BRIGHT} />
      {/* Face & carrot nose */}
      <circle cx={-3.8} cy={-36.5} r={1.45} fill={OUTLINE} />
      <circle cx={3.8} cy={-36.5} r={1.45} fill={OUTLINE} />
      <polygon points="0,-34 9,-32.5 0,-31.2" fill="#E67E22" stroke={OUTLINE} strokeWidth={0.7} strokeLinejoin="round" />
      <path d="M -3.5 -30 Q 0 -27.8 3.5 -30" fill="none" stroke={OUTLINE} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

function ReindeerCharacter({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Antlers */}
      <path d="M -8 -41 L -13 -54 M -11 -48 L -17 -50 M -10 -45 L -6 -51" fill="none" stroke="#6E4427" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M 8 -41 L 13 -54 M 11 -48 L 17 -50 M 10 -45 L 6 -51" fill="none" stroke="#6E4427" strokeWidth={2.2} strokeLinecap="round" />
      {/* Ears */}
      <ellipse cx={-15} cy={-37} rx={5.2} ry={3} transform="rotate(-22 -15 -37)" fill={REINDEER_BROWN} stroke={OUTLINE} strokeWidth={1.1} />
      <ellipse cx={15} cy={-37} rx={5.2} ry={3} transform="rotate(22 15 -37)" fill={REINDEER_BROWN} stroke={OUTLINE} strokeWidth={1.1} />
      {/* Seated body */}
      <ellipse cx={0} cy={-14} rx={14} ry={13.5} fill={REINDEER_BROWN} stroke={OUTLINE} strokeWidth={1.2} />
      <ellipse cx={0} cy={-13} rx={8.5} ry={8.5} fill={REINDEER_BELLY} />
      {/* Hooves */}
      <ellipse cx={-11} cy={-4} rx={6.2} ry={4} fill={REINDEER_BROWN} stroke={OUTLINE} strokeWidth={1.1} />
      <ellipse cx={11} cy={-4} rx={6.2} ry={4} fill={REINDEER_BROWN} stroke={OUTLINE} strokeWidth={1.1} />
      {/* Green scarf */}
      <rect x={-11} y={-24.5} width={22} height={4.8} rx={2.2} fill={EVERGREEN_LIGHT} stroke={OUTLINE} strokeWidth={1} />
      <rect x={4} y={-21.5} width={4.8} height={9} rx={1.6} fill={EVERGREEN_LIGHT} stroke={OUTLINE} strokeWidth={1} />
      {/* Head & snout */}
      <ellipse cx={0} cy={-33} rx={13} ry={11} fill={REINDEER_BROWN} stroke={OUTLINE} strokeWidth={1.2} />
      <ellipse cx={0} cy={-29.5} rx={7.5} ry={5.5} fill={REINDEER_BELLY} />
      {/* Shiny red nose & eyes */}
      <circle cx={-4.8} cy={-35.5} r={1.55} fill={OUTLINE} />
      <circle cx={4.8} cy={-35.5} r={1.55} fill={OUTLINE} />
      <circle cx={0} cy={-31.2} r={3.4} fill={CRANBERRY_BRIGHT} stroke={OUTLINE} strokeWidth={0.85} />
      <circle cx={-1} cy={-32.2} r={0.9} fill="#FFFFFF" />
      <path d="M -3 -26.5 Q 0 -24.5 3 -26.5" fill="none" stroke={OUTLINE} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

/**
 * Full festive character & snowflake constellation around the Page 1 letter grid
 */
export function FestivePuzzleDecorations({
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
  const topBandY = innerY + 18;
  const charBaseY = gridY - 2.5;
  const leftMarginMidX = (innerX + gridX) / 2;
  const rightMarginMidX = (gridX + gridSizePt + rightEdge) / 2;
  const gridMidY = gridY + gridSizePt * 0.5;
  const gridBottomY = gridY + gridSizePt;

  return (
    <g>
      {/* Top center snowflake cluster */}
      <SnowflakeVector cx={centerX - 54} cy={topBandY + 1} r={7.5} color={ICE_BLUE} strokeWidth={0.95} />
      <SnowflakeVector cx={centerX - 27} cy={topBandY - 3} r={4.6} color={ICE_BLUE_SOFT} strokeWidth={0.8} />
      <SnowflakeVector cx={centerX} cy={topBandY + 3} r={11} color={ICE_BLUE} strokeWidth={1} />
      <SnowflakeVector cx={centerX + 27} cy={topBandY - 3} r={4.6} color={ICE_BLUE_SOFT} strokeWidth={0.8} />
      <SnowflakeVector cx={centerX + 54} cy={topBandY + 1} r={7.5} color={ICE_BLUE} strokeWidth={0.95} />

      {/* 5 holiday characters perched evenly along the top edge of the grid */}
      <g transform={`translate(${gridX + gridSizePt * 0.06}, ${charBaseY}) scale(0.84)`}>
        <ElfCharacter x={0} y={0} variant="green-wave" />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.30}, ${charBaseY}) scale(0.88)`}>
        <CandyCaneCharacter x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.58}, ${charBaseY}) scale(0.86)`}>
        <PenguinCharacter x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.78}, ${charBaseY}) scale(0.82)`}>
        <GingerbreadCharacter x={0} y={0} />
      </g>
      <g transform={`translate(${gridX + gridSizePt * 0.96}, ${charBaseY}) scale(0.84)`}>
        <ElfCharacter x={0} y={0} variant="red-gift" />
      </g>

      {/* Snowflakes tucked above the characters */}
      <SnowflakeVector cx={gridX + gridSizePt * 0.19} cy={charBaseY - 36} r={7.2} color={ICE_BLUE} strokeWidth={0.95} />
      <SnowflakeVector cx={gridX + gridSizePt * 0.45} cy={charBaseY - 35} r={8} color={ICE_BLUE} strokeWidth={0.95} />

      {/* Left margin ornaments & snowflakes */}
      <OrnamentVector cx={leftMarginMidX - 10} cy={gridY - 26} r={6.2} color={EVERGREEN} />
      <SnowflakeVector cx={innerX + 18} cy={gridY - 4} r={5.5} color={ICE_BLUE_SOFT} strokeWidth={0.8} />
      <OrnamentVector cx={leftMarginMidX - 2} cy={gridY + 34} r={6} color={EVERGREEN} />
      <SnowflakeVector cx={leftMarginMidX + 14} cy={gridY + 72} r={8.5} color={ICE_BLUE} strokeWidth={0.95} />
      <SnowflakeVector cx={leftMarginMidX - 10} cy={gridY + 106} r={7.5} color={ICE_BLUE} strokeWidth={0.9} />
      <SnowflakeVector cx={leftMarginMidX + 8} cy={gridMidY + 34} r={8.2} color={ICE_BLUE} strokeWidth={0.95} />

      {/* Right margin ornaments & snowflakes */}
      <SnowflakeVector cx={rightMarginMidX + 4} cy={gridY - 34} r={8.2} color={ICE_BLUE} strokeWidth={0.95} />
      <OrnamentVector cx={rightMarginMidX + 6} cy={gridY + 4} r={6.4} color={CRANBERRY} />
      <SnowflakeVector cx={rightMarginMidX + 4} cy={gridY + 48} r={8.2} color={ICE_BLUE} strokeWidth={0.95} />
      <OrnamentVector cx={rightMarginMidX - 16} cy={gridY + 86} r={5.8} color={EVERGREEN} />
      <OrnamentVector cx={rightMarginMidX + 6} cy={gridY + 124} r={6.2} color={CRANBERRY} />
      <OrnamentVector cx={rightMarginMidX - 8} cy={gridMidY + 44} r={6.2} color={CRANBERRY} />

      {/* Snowman (bottom-left beside grid) & Reindeer (bottom-right beside grid) */}
      <g transform={`translate(${leftMarginMidX + 2}, ${gridBottomY + 4}) scale(0.9)`}>
        <SnowmanCharacter x={0} y={0} />
      </g>
      <g transform={`translate(${rightMarginMidX - 2}, ${gridBottomY + 4}) scale(0.88)`}>
        <ReindeerCharacter x={0} y={0} />
      </g>
    </g>
  );
}
