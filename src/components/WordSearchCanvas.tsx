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
import {
  ClassicBookplateDivider,
  ClassicCornerFrame,
  ClassicFooterMotif,
  ClassicGridBorder,
  ClassicPuzzleDecorations,
  ClassicTopCrown,
} from './ClassicPressVectors';
import {
  ModernWarmCornerFrame,
  ModernWarmDivider,
  ModernWarmFooterMotif,
  ModernWarmGridBorder,
  ModernWarmPuzzleDecorations,
  ModernWarmTopCrown,
} from './ModernWarmVectors';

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
    description: 'Scrollwork corners, vintage bookplate frame & literary vignettes',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#A6864B]'],
  },
  {
    id: 'modern-warm',
    name: 'Modern Warm',
    description: 'Eucalyptus sprigs, woven terracotta grid & boho sun/arch motifs',
    isPro: true,
    swatchClasses: ['bg-[#FAF5EE]', 'bg-[#C66B4E]', 'bg-[#6A8570]'],
  },
];

interface ThemePalette {
  pageFill: string;
  frameStroke: string;
  frameWidth: number;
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
    frameWidth: 1.35,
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
    mutedTextFill: '#546883',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    gridFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
    bodyIsSerif: true,
    answerHighlights: ['#C7D7EE', '#ECD9A9', '#D6CFE8', '#C3DFD1'],
  },
  'modern-warm': {
    pageFill: '#FAF5EE',
    frameStroke: '#C66B4E',
    frameWidth: 1.05,
    kickerFill: '#C66B4E',
    headingFill: '#3A2B24',
    subtitleFill: '#6E5548',
    dividerStroke: '#D4A58E',
    gridBorderStroke: '#C66B4E',
    gridFill: '#FFFFFF',
    gridLetterFill: '#3A2B24',
    clueNumFill: '#B3593D',
    clueTextFill: '#3A2B24',
    clueCountFill: '#8B7062',
    mutedTextFill: '#7D6356',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    gridFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    bodyIsSerif: false,
    answerHighlights: ['#F2C3AC', '#C9DBC8', '#F2D69E', '#E8C5B8'],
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
    const maxLines = 2;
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

function DualToneTitle({
  text,
  centerX,
  y,
  fontSize,
  fontFamily,
  primaryColor,
  secondaryColor,
  italic = false,
}: {
  text: string;
  centerX: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  primaryColor: string;
  secondaryColor: string;
  italic?: boolean;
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
      fontStyle={italic ? 'italic' : 'normal'}
      textAnchor="middle"
      dominantBaseline="alphabetic"
    >
      {words.map((word, idx) => (
        <tspan
          key={`${word}-${idx}`}
          fill={idx % 2 === 0 ? primaryColor : secondaryColor}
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
  const isClassic = themeId === 'classic-press';
  const isModernWarm = themeId === 'modern-warm';
  const isIllustratedPro = isFestive || isClassic || isModernWarm;
  const isA4 = paper.id === 'a4';

  const renderSheet = (isAnswerKey: boolean, pageIndex: number) => {
    const pageNumber = pageIndex + 1;
    const sheetKicker = isAnswerKey ? 'ANSWER KEY' : displayKicker;

    // Spatial layout geometry calibrated for both US Letter (612x792) and A4 (595.28x841.89)
    const contentPadX = isIllustratedPro ? 26 : 24;
    const contentX = innerX + contentPadX;
    const contentW = innerW - contentPadX * 2;

    const titleMaxW = isIllustratedPro ? innerW - 148 : contentW - 12;
    const baseTitleSize = isIllustratedPro
      ? isAnswerKey
        ? 21
        : isModernWarm
          ? 23
          : 25
      : isAnswerKey
        ? 19
        : 22;
    const titleFontSize = fitTitleFontSize(
      displayTitle,
      titleMaxW,
      baseTitleSize,
      14,
      palette.titleFont.includes('Times')
    );

    // Compute grid placement & sizing cleanly across illustrated Pro themes vs Ink Saver
    let gridY: number;
    let gridSizePt: number;

    if (isIllustratedPro) {
      if (isAnswerKey) {
        gridY = innerY + 118;
        gridSizePt = isA4 ? 334 : 318;
      } else {
        gridY = innerY + 166;
        gridSizePt = isA4 ? 326 : 312;
      }
    } else {
      gridY = innerY + (isAnswerKey ? 104 : 112);
      gridSizePt = isA4 ? 360 : 338;
    }

    const gridX = centerX - gridSizePt / 2;
    const gridPadding = isIllustratedPro ? 6 : 5;
    const gridInnerX = gridX + gridPadding;
    const gridInnerY = gridY + gridPadding;
    const gridInnerSize = gridSizePt - gridPadding * 2;
    const cellSize = gridInnerSize / puzzle.size;
    const gridFontSize = Math.min(13.5, Math.max(9.2, cellSize * 0.57));

    // Clue list & wrapped instruction region below grid
    const clueDividerY = gridY + gridSizePt + (isIllustratedPro ? 15 : 16);
    const clueStartY = clueDividerY + 15;
    const footerY = innerBottom - 14;
    const rawInstruction = isAnswerKey
      ? `Answer key (Page ${pageNumber} of ${pageCount}) · ${puzzle.placements.length} hidden words placed in a ${puzzle.size} × ${puzzle.size} grid.`
      : instructionText;
    const instructionFontSize = palette.bodyIsSerif ? 7.6 : 7.2;
    const instructionLineHeight = 9.4;
    const instructionMaxW = contentW - 16;
    const instructionLines = wrapSvgText(
      rawInstruction,
      instructionMaxW,
      instructionFontSize,
      palette.bodyIsSerif,
      2
    );
    const instructionBottomY = isIllustratedPro ? innerBottom - 31 : innerBottom - 29;
    const instructionFirstY =
      instructionBottomY - (instructionLines.length - 1) * instructionLineHeight;
    const clueAvailableH = Math.max(82, instructionFirstY - 12 - clueStartY);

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
          ) : isClassic ? (
            <ClassicCornerFrame
              innerX={innerX}
              innerY={innerY}
              innerW={innerW}
              innerH={innerH}
              compact={isAnswerKey}
            />
          ) : isModernWarm ? (
            <ModernWarmCornerFrame
              innerX={innerX}
              innerY={innerY}
              innerW={innerW}
              innerH={innerH}
              compact={isAnswerKey}
            />
          ) : (
            <rect
              x={innerX}
              y={innerY}
              width={innerW}
              height={innerH}
              fill="none"
              stroke={palette.frameStroke}
              strokeWidth={palette.frameWidth}
            />
          )}

          {/* Page Header */}
          {isIllustratedPro ? (
            <g>
              {/* Compact top crown motif on Page 2 (Page 1 crown renders inside Decorations) */}
              {isAnswerKey ? (
                isFestive ? (
                  <g>
                    <SnowflakeVector cx={centerX - 36} cy={innerY + 18} r={6} color="#4E7D98" strokeWidth={0.85} />
                    <SnowflakeVector cx={centerX} cy={innerY + 18} r={8.5} color="#4E7D98" strokeWidth={0.95} />
                    <SnowflakeVector cx={centerX + 36} cy={innerY + 18} r={6} color="#4E7D98" strokeWidth={0.85} />
                  </g>
                ) : isClassic ? (
                  <ClassicTopCrown cx={centerX} cy={innerY + 18} compact />
                ) : (
                  <ModernWarmTopCrown cx={centerX} cy={innerY + 18} compact />
                )
              ) : null}

              {sheetKicker ? (
                <text
                  x={centerX}
                  y={innerY + (isAnswerKey ? 44 : 45)}
                  fill={palette.kickerFill}
                  fontFamily={palette.bodyFont}
                  fontSize={8.5}
                  fontWeight={700}
                  letterSpacing={2.5}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {sheetKicker}
                </text>
              ) : null}

              {isFestive ? (
                <DualToneTitle
                  text={displayTitle}
                  centerX={centerX}
                  y={innerY + (isAnswerKey ? 70 : 73)}
                  fontSize={titleFontSize}
                  fontFamily={palette.titleFont}
                  primaryColor="#A81C2E"
                  secondaryColor="#1D5B44"
                  italic
                />
              ) : isModernWarm ? (
                <DualToneTitle
                  text={displayTitle}
                  centerX={centerX}
                  y={innerY + (isAnswerKey ? 70 : 73)}
                  fontSize={titleFontSize}
                  fontFamily={palette.titleFont}
                  primaryColor="#3A2B24"
                  secondaryColor="#C66B4E"
                />
              ) : (
                <text
                  x={centerX}
                  y={innerY + (isAnswerKey ? 70 : 73)}
                  fill={palette.headingFill}
                  fontFamily={palette.titleFont}
                  fontSize={titleFontSize}
                  fontWeight={700}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {displayTitle}
                </text>
              )}

              {displaySubtitle ? (
                <text
                  x={centerX}
                  y={innerY + (isAnswerKey ? 87 : 91)}
                  fill={palette.subtitleFill}
                  fontFamily={palette.bodyFont}
                  fontSize={10}
                  fontStyle={isModernWarm ? 'normal' : 'italic'}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {isAnswerKey
                    ? `${displaySubtitle} · Solved Grid & Clue Key`
                    : displaySubtitle}
                </text>
              ) : null}

              {isFestive ? (
                <HollyDivider cx={centerX} cy={innerY + (isAnswerKey ? 102 : 108)} halfWidth={96} />
              ) : isClassic ? (
                <ClassicBookplateDivider cx={centerX} cy={innerY + (isAnswerKey ? 102 : 108)} halfWidth={100} />
              ) : (
                <ModernWarmDivider cx={centerX} cy={innerY + (isAnswerKey ? 102 : 108)} halfWidth={96} />
              )}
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
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {isAnswerKey ? 'Solved Grid & Reference Key' : displaySubtitle}
                </text>
              ) : null}
              <line
                x1={contentX + 36}
                y1={innerY + 88}
                x2={contentX + contentW - 36}
                y2={innerY + 88}
                stroke={palette.dividerStroke}
                strokeWidth={0.7}
              />
            </g>
          )}

          {/* Page 1 Thematic Illustrations & Margin Accents */}
          {!isAnswerKey ? (
            isFestive ? (
              <FestivePuzzleDecorations
                gridX={gridX}
                gridY={gridY}
                gridSizePt={gridSizePt}
                innerX={innerX}
                innerY={innerY}
                innerW={innerW}
                centerX={centerX}
              />
            ) : isClassic ? (
              <ClassicPuzzleDecorations
                gridX={gridX}
                gridY={gridY}
                gridSizePt={gridSizePt}
                innerX={innerX}
                innerY={innerY}
                innerW={innerW}
                centerX={centerX}
              />
            ) : isModernWarm ? (
              <ModernWarmPuzzleDecorations
                gridX={gridX}
                gridY={gridY}
                gridSizePt={gridSizePt}
                innerX={innerX}
                innerY={innerY}
                innerW={innerW}
                centerX={centerX}
              />
            ) : null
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
          ) : isClassic ? (
            <ClassicGridBorder
              x={gridX}
              y={gridY}
              width={gridSizePt}
              height={gridSizePt}
            />
          ) : isModernWarm ? (
            <ModernWarmGridBorder
              x={gridX}
              y={gridY}
              width={gridSizePt}
              height={gridSizePt}
            />
          ) : (
            <rect
              x={gridX}
              y={gridY}
              width={gridSizePt}
              height={gridSizePt}
              fill={palette.gridFill}
              stroke={palette.gridBorderStroke}
              strokeWidth={0.95}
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

                      const isLastLine = lineIdx === lines.length - 1;
                      const countSuffix =
                        !isAnswerKey && showLetterCounts && item.letterCount > 0
                          ? ` (${item.letterCount})`
                          : '';
                      const hasCountSuffix =
                        isLastLine &&
                        countSuffix.length > 0 &&
                        lineText.endsWith(countSuffix);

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

          {/* Instruction Line(s) — wrapped safely inside margins */}
          <g>
            {instructionLines.map((line, lineIdx) => (
              <text
                key={lineIdx}
                x={centerX}
                y={instructionFirstY + lineIdx * instructionLineHeight}
                fill={palette.mutedTextFill}
                fontFamily={palette.bodyFont}
                fontSize={instructionFontSize}
                fontStyle={isFestive || isClassic ? 'italic' : 'normal'}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ))}
          </g>

          {/* Footer Zone */}
          {isFestive ? (
            <FooterGiftMotif cx={centerX} cy={innerBottom - 14} />
          ) : isClassic ? (
            <ClassicFooterMotif cx={centerX} cy={innerBottom - 14} />
          ) : isModernWarm ? (
            <ModernWarmFooterMotif cx={centerX} cy={innerBottom - 14} />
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
