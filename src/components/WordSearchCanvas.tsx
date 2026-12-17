import React from 'react';
import type {
  ClueEntry,
  DifficultyLevel,
  GeneratedPuzzle,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  estimateTextWidthPt,
  getDirectionInstruction,
  normalizeAnswerWord,
  wrapSvgText,
} from '../utils/wordSearchEngine';
import {
  CandyCaneBorder,
  FestiveCornerFrame,
  FestivePuzzleDecorations,
  FooterGiftMotif,
  HollyDivider,
  SnowflakeVector,
} from './FestiveVectors';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white minimalist layout for low-ink home printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#666666]'],
  },
  {
    id: 'festive-holiday',
    name: 'Festive Holiday',
    description: 'Pine boughs, candy-cane grid, snowflakes & holiday characters',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#A81C2E]', 'bg-[#1D5B44]'],
  },
  {
    id: 'classic-press',
    name: 'Classic Press',
    description: 'Editorial navy double-rule border with warm brass & serif type',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#A6864B]'],
  },
  {
    id: 'modern-warm',
    name: 'Modern Warm',
    description: 'Warm sand page with terracotta header band & espresso type',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#3A2B24]'],
  },
];

interface ThemePalette {
  pageFill: string;
  frameStroke: string;
  frameWidth: number;
  innerFrameStroke: string | null;
  accentColor: string;
  kickerFill: string;
  headingFill: string;
  subtitleFill: string;
  dividerStroke: string;
  gridBorderStroke: string;
  gridFill: string;
  gridLetterFill: string;
  clueNumFill: string;
  clueTextFill: string;
  clueCountFill: string;
  mutedTextFill: string;
  headerBandFill: string | null;
  headerBandText: string | null;
  titleFont: string;
  bodyFont: string;
  gridFont: string;
  metaFont: string;
  bodyIsSerif: boolean;
  answerHighlights: string[];
}

const THEME_PALETTES: Record<ThemeId, ThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    frameStroke: '#111111',
    frameWidth: 0.9,
    innerFrameStroke: null,
    accentColor: '#111111',
    kickerFill: '#555555',
    headingFill: '#111111',
    subtitleFill: '#4A4A4A',
    dividerStroke: '#CCCCCC',
    gridBorderStroke: '#111111',
    gridFill: '#FFFFFF',
    gridLetterFill: '#111111',
    clueNumFill: '#111111',
    clueTextFill: '#1F1F1F',
    clueCountFill: '#666666',
    mutedTextFill: '#666666',
    headerBandFill: null,
    headerBandText: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    bodyIsSerif: false,
    answerHighlights: ['#D1D5DB', '#BFC5CE', '#CBD5E1'],
  },
  'festive-holiday': {
    pageFill: '#FFFFFF',
    frameStroke: '#1D5B44',
    frameWidth: 0.9,
    innerFrameStroke: null,
    accentColor: '#A81C2E',
    kickerFill: '#A81C2E',
    headingFill: '#1D5B44',
    subtitleFill: '#334155',
    dividerStroke: '#2D6B53',
    gridBorderStroke: '#A81C2E',
    gridFill: '#FFFFFF',
    gridLetterFill: '#161616',
    clueNumFill: '#1D5B44',
    clueTextFill: '#1E293B',
    clueCountFill: '#64748B',
    mutedTextFill: '#526575',
    headerBandFill: null,
    headerBandText: null,
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    gridFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
    bodyIsSerif: true,
    answerHighlights: ['#F5B7B1', '#A9DFBF', '#AED6F1', '#F9E79F', '#D7BDE2'],
  },
  'classic-press': {
    pageFill: '#FFFFFF',
    frameStroke: '#1B365D',
    frameWidth: 1.4,
    innerFrameStroke: '#1B365D',
    accentColor: '#A6864B',
    kickerFill: '#A6864B',
    headingFill: '#1B365D',
    subtitleFill: '#495D7A',
    dividerStroke: '#A6864B',
    gridBorderStroke: '#1B365D',
    gridFill: '#FFFFFF',
    gridLetterFill: '#10213A',
    clueNumFill: '#1B365D',
    clueTextFill: '#1E293B',
    clueCountFill: '#62748E',
    mutedTextFill: '#62748E',
    headerBandFill: null,
    headerBandText: null,
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    gridFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
    bodyIsSerif: true,
    answerHighlights: ['#BFDBFE', '#FDE68A', '#C7D2FE', '#BBF7D0'],
  },
  'modern-warm': {
    pageFill: '#FAF5EE',
    frameStroke: '#C66B4E',
    frameWidth: 1.15,
    innerFrameStroke: null,
    accentColor: '#C66B4E',
    kickerFill: '#F5E5DA',
    headingFill: '#3A2B24',
    subtitleFill: '#785B4C',
    dividerStroke: '#D9B6A3',
    gridBorderStroke: '#C66B4E',
    gridFill: '#FFFFFF',
    gridLetterFill: '#3A2B24',
    clueNumFill: '#B3593D',
    clueTextFill: '#3A2B24',
    clueCountFill: '#8B7062',
    mutedTextFill: '#8B7062',
    headerBandFill: '#C66B4E',
    headerBandText: '#FAF5EE',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    bodyIsSerif: false,
    answerHighlights: ['#F5C6AA', '#D6E4C3', '#F3D9A4', '#E6C3B8'],
  },
};

export interface WordSearchCanvasProps {
  kicker: string;
  title: string;
  subtitle: string;
  entries: ClueEntry[];
  puzzle: GeneratedPuzzle;
  difficulty: DifficultyLevel;
  showLetterCounts: boolean;
  includeAnswerKey: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

interface DisplayClueItem {
  num: number;
  word: string;
  clue: string;
  letterCount: number;
  isPlaced: boolean;
}

function clampSingleLine(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function fitTitleFontSize(
  text: string,
  maxWidthPt: number,
  baseSize: number,
  minSize: number,
  isSerif: boolean
): number {
  let size = baseSize;
  while (size > minSize && estimateTextWidthPt(text, size, isSerif) > maxWidthPt) {
    size -= 0.75;
  }
  return size;
}

interface ClueLayoutMetrics {
  fontSize: number;
  lineHeight: number;
  itemGap: number;
  leftBlocks: { item: DisplayClueItem; lines: string[]; yStart: number }[];
  rightBlocks: { item: DisplayClueItem; lines: string[]; yStart: number }[];
}

function computeTwoColumnClueLayout(
  items: DisplayClueItem[],
  startY: number,
  availableHeight: number,
  colTextWidth: number,
  isSerif: boolean,
  isAnswerKey: boolean,
  showLetterCounts: boolean
): ClueLayoutMetrics {
  const splitIdx = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, splitIdx);
  const rightItems = items.slice(splitIdx);

  const candidates = [
    { fontSize: 9.0, lineHeight: 11.2, itemGap: 4.4 },
    { fontSize: 8.5, lineHeight: 10.6, itemGap: 3.8 },
    { fontSize: 8.0, lineHeight: 9.9, itemGap: 3.2 },
    { fontSize: 7.5, lineHeight: 9.2, itemGap: 2.6 },
    { fontSize: 7.0, lineHeight: 8.5, itemGap: 2.0 },
  ];

  const formatClueString = (item: DisplayClueItem): string => {
    if (isAnswerKey) {
      const answerLabel = item.word || '(No word)';
      return item.clue ? `${answerLabel} — ${item.clue}` : answerLabel;
    }
    const base = item.clue || `Find the ${item.letterCount}-letter hidden word`;
    return showLetterCounts && item.letterCount > 0 ? `${base} (${item.letterCount})` : base;
  };

  for (let cIdx = 0; cIdx < candidates.length; cIdx += 1) {
    const cfg = candidates[cIdx];
    const maxLines = isAnswerKey ? 2 : 2;
    const measureColumn = (colItems: DisplayClueItem[]) => {
      let y = startY;
      const blocks: { item: DisplayClueItem; lines: string[]; yStart: number }[] = [];
      for (const item of colItems) {
        const text = formatClueString(item);
        const lines = wrapSvgText(text, colTextWidth, cfg.fontSize, isSerif, maxLines);
        blocks.push({ item, lines, yStart: y });
        y += lines.length * cfg.lineHeight + cfg.itemGap;
      }
      const totalH = Math.max(0, y - startY - (colItems.length > 0 ? cfg.itemGap : 0));
      return { blocks, totalH };
    };

    const leftRes = measureColumn(leftItems);
    const rightRes = measureColumn(rightItems);
    const neededH = Math.max(leftRes.totalH, rightRes.totalH);

    if (neededH <= availableHeight || cIdx === candidates.length - 1) {
      return {
        fontSize: cfg.fontSize,
        lineHeight: cfg.lineHeight,
        itemGap: cfg.itemGap,
        leftBlocks: leftRes.blocks,
        rightBlocks: rightRes.blocks,
      };
    }
  }

  return {
    fontSize: 7.5,
    lineHeight: 9.2,
    itemGap: 2.5,
    leftBlocks: [],
    rightBlocks: [],
  };
}

function FestiveColoredTitle({
  text,
  centerX,
  y,
  fontSize,
  fontFamily,
}: {
  text: string;
  centerX: number;
  y: number;
  fontSize: number;
  fontFamily: string;
}) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return null;
  }

  return (
    <text
      x={centerX}
      y={y}
      fontFamily={fontFamily}
      fontSize={fontSize}
      fontWeight={700}
      fontStyle="italic"
      textAnchor="middle"
      dominantBaseline="alphabetic"
    >
      {words.map((word, idx) => (
        <tspan
          key={`${word}-${idx}`}
          fill={idx % 2 === 0 ? '#A81C2E' : '#1D5B44'}
        >
          {idx === 0 ? word : ` ${word}`}
        </tspan>
      ))}
    </text>
  );
}

export function WordSearchCanvas({
  kicker,
  title,
  subtitle,
  entries,
  puzzle,
  difficulty,
  showLetterCounts,
  includeAnswerKey,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: WordSearchCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  // RULES.md Watermark Rule: ONLY on Free theme when user does NOT have Pro access
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const innerBottom = innerY + innerH;
  const centerX = widthPt / 2;

  const displayKicker = clampSingleLine(kicker, 40).toUpperCase();
  const displayTitle = clampSingleLine(title || 'Clue Word Search', 60);
  const displaySubtitle = clampSingleLine(subtitle, 90);
  const instructionText = getDirectionInstruction(difficulty, includeAnswerKey);

  const placedSet = new Set(puzzle.placements.map((p) => p.entryId));
  const displayClues: DisplayClueItem[] = entries
    .map((entry, idx) => {
      const cleanWord = normalizeAnswerWord(entry.word);
      return {
        num: idx + 1,
        word: cleanWord,
        clue: entry.clue.trim(),
        letterCount: cleanWord.length,
        isPlaced: placedSet.has(entry.id),
      };
    })
    .filter((item) => item.word.length > 0 || item.clue.length > 0);

  const pageCount = includeAnswerKey ? 2 : 1;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const isFestive = themeId === 'festive-holiday';
  const isModernWarm = themeId === 'modern-warm';
  const isClassic = themeId === 'classic-press';
  const isA4 = paper.id === 'a4';

  const renderSheet = (isAnswerKey: boolean, pageIndex: number) => {
    const pageNumber = pageIndex + 1;
    const sheetKicker = isAnswerKey
      ? 'ANSWER KEY'
      : displayKicker;

    // Spatial layout geometry calibrated for both US Letter (612x792) and A4 (595.28x841.89)
    const contentPadX = isFestive ? 26 : 24;
    const contentX = innerX + contentPadX;
    const contentW = innerW - contentPadX * 2;

    const titleMaxW = isFestive ? innerW - 140 : contentW - 12;
    const baseTitleSize = isFestive ? (isAnswerKey ? 21 : 25) : isAnswerKey ? 19 : 22;
    const titleFontSize = fitTitleFontSize(
      displayTitle,
      titleMaxW,
      baseTitleSize,
      14,
      palette.titleFont.includes('Times')
    );

    // Compute grid placement & sizing cleanly for each theme
    let gridY: number;
    let gridSizePt: number;

    if (isFestive) {
      if (isAnswerKey) {
        gridY = innerY + 118;
        gridSizePt = isA4 ? 334 : 318;
      } else {
        gridY = innerY + 166;
        gridSizePt = isA4 ? 326 : 312;
      }
    } else if (isModernWarm) {
      gridY = innerY + (isAnswerKey ? 112 : 118);
      gridSizePt = isA4 ? 356 : 334;
    } else {
      gridY = innerY + (isAnswerKey ? 104 : 112);
      gridSizePt = isA4 ? 360 : 338;
    }

    const gridX = centerX - gridSizePt / 2;
    const gridPadding = isFestive ? 6 : 5;
    const gridInnerX = gridX + gridPadding;
    const gridInnerY = gridY + gridPadding;
    const gridInnerSize = gridSizePt - gridPadding * 2;
    const cellSize = gridInnerSize / puzzle.size;
    const gridFontSize = Math.min(13.5, Math.max(9.2, cellSize * 0.57));

    // Clue list region below grid
    const clueDividerY = gridY + gridSizePt + (isFestive ? 15 : 16);
    const clueStartY = clueDividerY + 15;
    const footerY = innerBottom - (isFestive ? 14 : 14);
    const instructionY = isFestive ? innerBottom - 34 : innerBottom - 30;
    const clueAvailableH = Math.max(88, instructionY - 12 - clueStartY);

    const colGap = 18;
    const colWidth = (contentW - colGap) / 2;
    const numColWidth = 17;
    const colTextWidth = colWidth - numColWidth;

    const clueLayout = computeTwoColumnClueLayout(
      displayClues,
      clueStartY,
      clueAvailableH,
      colTextWidth,
      palette.bodyIsSerif,
      isAnswerKey,
      showLetterCounts
    );

    const leftColX = contentX;
    const rightColX = contentX + colWidth + colGap;

    return (
      <div
        key={`${paper.id}-${isAnswerKey ? 'key' : 'puzzle'}`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(pageIndex, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`${displayTitle} - ${isAnswerKey ? 'Answer Key' : 'Puzzle'} (Page ${pageNumber} of ${pageCount})`}
        >
          {/* Full-bleed flat paper background */}
          <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

          {/* Theme Frame Layer */}
          {isFestive ? (
            <FestiveCornerFrame
              innerX={innerX}
              innerY={innerY}
              innerW={innerW}
              innerH={innerH}
              compact={isAnswerKey}
            />
          ) : (
            <g>
              <rect
                x={innerX}
                y={innerY}
                width={innerW}
                height={innerH}
                fill="none"
                stroke={palette.frameStroke}
                strokeWidth={palette.frameWidth}
              />
              {palette.innerFrameStroke ? (
                <rect
                  x={innerX + 4}
                  y={innerY + 4}
                  width={innerW - 8}
                  height={innerH - 8}
                  fill="none"
                  stroke={palette.innerFrameStroke}
                  strokeWidth={0.55}
                />
              ) : null}
            </g>
          )}

          {/* Page Header */}
          {isFestive ? (
            <g>
              {isAnswerKey ? (
                <g>
                  <SnowflakeVector cx={centerX - 36} cy={innerY + 18} r={6} color="#4E7D98" strokeWidth={0.85} />
                  <SnowflakeVector cx={centerX} cy={innerY + 18} r={8.5} color="#4E7D98" strokeWidth={0.95} />
                  <SnowflakeVector cx={centerX + 36} cy={innerY + 18} r={6} color="#4E7D98" strokeWidth={0.85} />
                </g>
              ) : null}

              {sheetKicker ? (
                <text
                  x={centerX}
                  y={innerY + (isAnswerKey ? 44 : 45)}
                  fill={palette.kickerFill}
                  fontFamily={palette.bodyFont}
                  fontSize={8.5}
                  fontWeight={700}
                  letterSpacing={2.6}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {sheetKicker}
                </text>
              ) : null}

              <FestiveColoredTitle
                text={displayTitle}
                centerX={centerX}
                y={innerY + (isAnswerKey ? 70 : 73)}
                fontSize={titleFontSize}
                fontFamily={palette.titleFont}
              />

              {displaySubtitle ? (
                <text
                  x={centerX}
                  y={innerY + (isAnswerKey ? 87 : 91)}
                  fill={palette.subtitleFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontStyle="italic"
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {isAnswerKey
                    ? `${displaySubtitle} · Solved Grid & Clue Key`
                    : displaySubtitle}
                </text>
              ) : null}

              <HollyDivider cx={centerX} cy={innerY + (isAnswerKey ? 102 : 108)} halfWidth={96} />
            </g>
          ) : isModernWarm && palette.headerBandFill ? (
            <g>
              <rect
                x={innerX}
                y={innerY}
                width={innerW}
                height={isAnswerKey ? 88 : 94}
                fill={palette.headerBandFill}
              />
              {sheetKicker ? (
                <text
                  x={centerX}
                  y={innerY + 23}
                  fill={palette.kickerFill}
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={700}
                  letterSpacing={2.2}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {sheetKicker}
                </text>
              ) : null}
              <text
                x={centerX}
                y={innerY + (sheetKicker ? 50 : 45)}
                fill={palette.headerBandText ?? '#FFFFFF'}
                fontFamily={palette.titleFont}
                fontSize={titleFontSize}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displayTitle}
              </text>
              {displaySubtitle ? (
                <text
                  x={centerX}
                  y={innerY + (isAnswerKey ? 71 : 74)}
                  fill="#F6E6DC"
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {isAnswerKey ? 'Solved Grid & Reference Key' : displaySubtitle}
                </text>
              ) : null}
            </g>
          ) : (
            <g>
              {sheetKicker ? (
                <text
                  x={centerX}
                  y={innerY + 27}
                  fill={palette.kickerFill}
                  fontFamily={palette.bodyFont}
                  fontSize={8}
                  fontWeight={700}
                  letterSpacing={2.2}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {sheetKicker}
                </text>
              ) : null}
              <text
                x={centerX}
                y={innerY + (sheetKicker ? 53 : 46)}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={titleFontSize}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displayTitle}
              </text>
              {displaySubtitle ? (
                <text
                  x={centerX}
                  y={innerY + 72}
                  fill={palette.subtitleFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontStyle={isClassic ? 'italic' : 'normal'}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {isAnswerKey ? 'Solved Grid & Reference Key' : displaySubtitle}
                </text>
              ) : null}
              {/* Clean single rule divider */}
              <line
                x1={contentX + 36}
                y1={innerY + 88}
                x2={contentX + contentW - 36}
                y2={innerY + 88}
                stroke={palette.dividerStroke}
                strokeWidth={isClassic ? 0.9 : 0.7}
              />
              {isClassic ? (
                <polygon
                  points={`${centerX},${innerY + 84.5} ${centerX + 3.5},${innerY + 88} ${centerX},${innerY + 91.5} ${centerX - 3.5},${innerY + 88}`}
                  fill={palette.accentColor}
                />
              ) : null}
            </g>
          )}

          {/* Festive Holiday Character & Snowflake Constellation (Page 1 only) */}
          {isFestive && !isAnswerKey ? (
            <FestivePuzzleDecorations
              gridX={gridX}
              gridY={gridY}
              gridSizePt={gridSizePt}
              innerX={innerX}
              innerY={innerY}
              innerW={innerW}
              centerX={centerX}
            />
          ) : null}

          {/* Letter Grid Frame */}
          {isFestive ? (
            <CandyCaneBorder
              x={gridX}
              y={gridY}
              width={gridSizePt}
              height={gridSizePt}
              thickness={4.2}
            />
          ) : (
            <rect
              x={gridX}
              y={gridY}
              width={gridSizePt}
              height={gridSizePt}
              fill={palette.gridFill}
              stroke={palette.gridBorderStroke}
              strokeWidth={isClassic ? 1.2 : 0.95}
            />
          )}

          {/* Page 2 Answer Key Highlights (rendered BEFORE letters so text stays razor-sharp) */}
          {isAnswerKey ? (
            <g>
              {puzzle.placements.map((placement, pIdx) => {
                const startX = gridInnerX + (placement.startCol + 0.5) * cellSize;
                const startY = gridInnerY + (placement.startRow + 0.5) * cellSize;
                const endX = gridInnerX + (placement.endCol + 0.5) * cellSize;
                const endY = gridInnerY + (placement.endRow + 0.5) * cellSize;
                const fillColor =
                  palette.answerHighlights[pIdx % palette.answerHighlights.length];

                return (
                  <g key={placement.entryId}>
                    <line
                      x1={startX}
                      y1={startY}
                      x2={endX}
                      y2={endY}
                      stroke={fillColor}
                      strokeWidth={cellSize * 0.72}
                      strokeLinecap="round"
                      strokeOpacity={0.7}
                    />
                  </g>
                );
              })}
            </g>
          ) : null}

          {/* Letter Grid Characters */}
          <g>
            {puzzle.grid.map((rowLetters, rowIdx) =>
              rowLetters.map((letter, colIdx) => {
                const cx = gridInnerX + (colIdx + 0.5) * cellSize;
                const cy = gridInnerY + (rowIdx + 0.5) * cellSize;
                return (
                  <text
                    key={`${rowIdx}-${colIdx}`}
                    x={cx}
                    y={cy}
                    fill={palette.gridLetterFill}
                    fontFamily={palette.gridFont}
                    fontSize={gridFontSize}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="central"
                  >
                    {letter}
                  </text>
                );
              })
            )}
          </g>

          {/* Subtle Divider Above Clue List */}
          <line
            x1={contentX}
            y1={clueDividerY}
            x2={contentX + contentW}
            y2={clueDividerY}
            stroke={palette.dividerStroke}
            strokeWidth={0.85}
          />

          {/* Two-Column Clue List */}
          <g>
            {[
              { blocks: clueLayout.leftBlocks, colX: leftColX },
              { blocks: clueLayout.rightBlocks, colX: rightColX },
            ].map((column, colIndex) => (
              <g key={colIndex}>
                {column.blocks.map(({ item, lines, yStart }) => (
                  <g key={item.num}>
                    {/* Right-aligned clue number */}
                    <text
                      x={column.colX + numColWidth - 5}
                      y={yStart + clueLayout.fontSize * 0.85}
                      fill={palette.clueNumFill}
                      fontFamily={palette.bodyFont}
                      fontSize={clueLayout.fontSize}
                      fontWeight={700}
                      textAnchor="end"
                      dominantBaseline="alphabetic"
                    >
                      {item.num}
                    </text>

                    {/* Wrapped clue lines */}
                    {lines.map((lineText, lineIdx) => {
                      const lineY =
                        yStart + clueLayout.fontSize * 0.85 + lineIdx * clueLayout.lineHeight;

                      // For Page 1 clues with letter counts at the end of the final line, style "(n)" softly
                      const isLastLine = lineIdx === lines.length - 1;
                      const countSuffix =
                        !isAnswerKey && showLetterCounts && item.letterCount > 0
                          ? ` (${item.letterCount})`
                          : '';
                      const hasCountSuffix =
                        isLastLine &&
                        countSuffix.length > 0 &&
                        lineText.endsWith(countSuffix);

                      // For Page 2 Answer Key first line, bold the answer word before " — "
                      const answerPrefix =
                        isAnswerKey && lineIdx === 0 && item.word
                          ? item.word
                          : '';
                      const hasAnswerPrefix =
                        answerPrefix.length > 0 && lineText.startsWith(answerPrefix);

                      if (hasCountSuffix) {
                        const mainText = lineText.slice(0, lineText.length - countSuffix.length);
                        return (
                          <text
                            key={lineIdx}
                            x={column.colX + numColWidth}
                            y={lineY}
                            fill={palette.clueTextFill}
                            fontFamily={palette.bodyFont}
                            fontSize={clueLayout.fontSize}
                            fontWeight={400}
                            dominantBaseline="alphabetic"
                          >
                            {mainText}
                            <tspan fill={palette.clueCountFill} fontSize={clueLayout.fontSize - 0.5}>
                              {countSuffix}
                            </tspan>
                          </text>
                        );
                      }

                      if (hasAnswerPrefix) {
                        const restText = lineText.slice(answerPrefix.length);
                        return (
                          <text
                            key={lineIdx}
                            x={column.colX + numColWidth}
                            y={lineY}
                            fill={palette.clueTextFill}
                            fontFamily={palette.bodyFont}
                            fontSize={clueLayout.fontSize}
                            fontWeight={400}
                            dominantBaseline="alphabetic"
                          >
                            <tspan fill={palette.clueNumFill} fontWeight={700}>
                              {answerPrefix}
                            </tspan>
                            {restText}
                          </text>
                        );
                      }

                      return (
                        <text
                          key={lineIdx}
                          x={column.colX + numColWidth}
                          y={lineY}
                          fill={palette.clueTextFill}
                          fontFamily={palette.bodyFont}
                          fontSize={clueLayout.fontSize}
                          fontWeight={400}
                          dominantBaseline="alphabetic"
                        >
                          {lineText}
                        </text>
                      );
                    })}
                  </g>
                ))}
              </g>
            ))}
          </g>

          {/* Instruction Line */}
          <text
            x={centerX}
            y={instructionY}
            fill={palette.mutedTextFill}
            fontFamily={palette.bodyFont}
            fontSize={7.8}
            fontStyle={isFestive || isClassic ? 'italic' : 'normal'}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {isAnswerKey
              ? `Answer key (Page ${pageNumber} of ${pageCount}) · ${puzzle.placements.length} hidden words placed in a ${puzzle.size} × ${puzzle.size} grid.`
              : instructionText}
          </text>

          {/* Footer Zone */}
          {isFestive ? (
            <FooterGiftMotif cx={centerX} cy={innerBottom - 14} />
          ) : (
            <g>
              <text
                x={contentX}
                y={footerY}
                fill={palette.mutedTextFill}
                fontFamily={palette.metaFont}
                fontSize={7.5}
                dominantBaseline="alphabetic"
              >
                {`${puzzle.size} × ${puzzle.size} Grid · ${paper.shortLabel}`}
              </text>

              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#999999"
                  fontFamily={palette.bodyFont}
                  fontSize={7.8}
                  fontWeight={400}
                  letterSpacing={0.35}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              <text
                x={contentX + contentW}
                y={footerY}
                fill={palette.headingFill}
                fontFamily={palette.metaFont}
                fontSize={7.5}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="alphabetic"
              >
                {`Page ${pageNumber} of ${pageCount}`}
              </text>
            </g>
          )}
        </svg>
      </div>
    );
  };

  return (
    <>
      {renderSheet(false, 0)}
      {includeAnswerKey ? renderSheet(true, 1) : null}
    </>
  );
}
