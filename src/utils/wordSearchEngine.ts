import type {
  ClueEntry,
  DifficultyLevel,
  GeneratedPuzzle,
  GridCellCoord,
  GridSizeOption,
  PlacedWord,
} from '../types/print';

export const MAX_CLUE_ENTRIES = 16;
export const MAX_WORD_LENGTH = 17;
export const MAX_CLUE_LENGTH = 110;

export const DEFAULT_CLUE_ENTRIES: ClueEntry[] = [
  {
    id: 'clue-1',
    word: 'SNICKERDOODLE',
    clue: "Grandma's cookie that never survives the afternoon",
  },
  {
    id: 'clue-2',
    word: 'MITTENS',
    clue: 'Maddie always loses exactly one of these',
  },
  {
    id: 'clue-3',
    word: 'SLEDDING',
    clue: 'How Dad discovered he is not twenty anymore',
  },
  {
    id: 'clue-4',
    word: 'COCOA',
    clue: 'Served with far too many marshmallows',
  },
  {
    id: 'clue-5',
    word: 'PAJAMAS',
    clue: 'Matching, plaid and mandatory on the big morning',
  },
  {
    id: 'clue-6',
    word: 'FIREPLACE',
    clue: 'Where Biscuit naps from November to March',
  },
  {
    id: 'clue-7',
    word: 'CAROLS',
    clue: 'What Uncle Ray sings loudly and off key',
  },
  {
    id: 'clue-8',
    word: 'SNOWMAN',
    clue: "He wore Dad's best scarf for a week",
  },
  {
    id: 'clue-9',
    word: 'CINNAMON',
    clue: 'The smell that means Mom is baking',
  },
  {
    id: 'clue-10',
    word: 'LIGHTS',
    clue: 'Tangled every single year, no matter what',
  },
  {
    id: 'clue-11',
    word: 'PUZZLE',
    clue: 'The thousand-piece tradition we never quite finish',
  },
  {
    id: 'clue-12',
    word: 'VERMONT',
    clue: 'Where we got snowed in this year',
  },
  {
    id: 'clue-13',
    word: 'WREATH',
    clue: 'It hangs on the front door',
  },
  {
    id: 'clue-14',
    word: 'EGGNOG',
    clue: 'Only Aunt Jo actually likes it',
  },
];

type DirectionVector = readonly [number, number];

const DIRECTIONS_BY_DIFFICULTY: Record<DifficultyLevel, readonly DirectionVector[]> = {
  easy: [
    [0, 1], // right
    [1, 0], // down
  ],
  standard: [
    [0, 1], // right
    [1, 0], // down
    [1, 1], // diagonal down-right
    [-1, 1], // diagonal up-right
  ],
  challenge: [
    [0, 1],
    [1, 0],
    [1, 1],
    [-1, 1],
    [0, -1],
    [-1, 0],
    [-1, -1],
    [1, -1],
  ],
};

// Weighted English letter pool for realistic, natural-looking filler letters
const FILLER_ALPHABET =
  'EEEEEEEEAAAAAAAARRRRRRRIIIIIIIOOOOOOOTTTTTTTNNNNNNNSSSSSSSLLLLLLCCCCCUUUUUDDDDUPPPPMMMMHHHHGGGGBBBFFYYWWKVXZJQ';

export function normalizeAnswerWord(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, MAX_WORD_LENGTH);
}

export function resolveGridSize(
  entries: ClueEntry[],
  option: GridSizeOption
): number {
  if (option !== 'auto') {
    return option;
  }

  let maxLen = 0;
  let totalLetters = 0;
  let validCount = 0;

  for (const entry of entries) {
    const clean = normalizeAnswerWord(entry.word);
    if (clean.length > 0) {
      validCount += 1;
      totalLetters += clean.length;
      if (clean.length > maxLen) {
        maxLen = clean.length;
      }
    }
  }

  if (maxLen > 15 || validCount > 14 || totalLetters > 125) {
    return 17;
  }
  if (maxLen > 13 || validCount > 10 || totalLetters > 72) {
    return 15;
  }
  return 13;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface CandidatePlacement {
  row: number;
  col: number;
  dRow: number;
  dCol: number;
  dirIndex: number;
  score: number;
}

interface PreparedEntry {
  entryId: string;
  index: number;
  word: string;
  clue: string;
}

function attemptGridBuild(
  prepared: PreparedEntry[],
  size: number,
  directions: readonly DirectionVector[],
  rng: () => number
): {
  board: (string | null)[][];
  placements: PlacedWord[];
  unplacedIds: string[];
  totalIntersections: number;
} {
  const board: (string | null)[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null)
  );
  const placements: PlacedWord[] = [];
  const unplacedIds: string[] = [];
  const dirUsage = new Array<number>(directions.length).fill(0);
  let totalIntersections = 0;

  // Place longest words first with gentle deterministic jitter for ties
  const ordered = prepared
    .map((item) => ({ item, tie: rng() }))
    .sort((a, b) => {
      if (b.item.word.length !== a.item.word.length) {
        return b.item.word.length - a.item.word.length;
      }
      return a.tie - b.tie;
    })
    .map((wrapped) => wrapped.item);

  for (const item of ordered) {
    const word = item.word;
    const len = word.length;
    const candidates: CandidatePlacement[] = [];

    for (let dirIndex = 0; dirIndex < directions.length; dirIndex += 1) {
      const [dRow, dCol] = directions[dirIndex];
      const minRow = dRow < 0 ? len - 1 : 0;
      const maxRow = dRow > 0 ? size - len : size - 1;
      const minCol = dCol < 0 ? len - 1 : 0;
      const maxCol = dCol > 0 ? size - len : size - 1;

      if (minRow > maxRow || minCol > maxCol) {
        continue;
      }

      for (let row = minRow; row <= maxRow; row += 1) {
        for (let col = minCol; col <= maxCol; col += 1) {
          let valid = true;
          let intersections = 0;

          for (let step = 0; step < len; step += 1) {
            const r = row + dRow * step;
            const c = col + dCol * step;
            const existing = board[r][c];
            if (existing !== null) {
              if (existing !== word[step]) {
                valid = false;
                break;
              }
              intersections += 1;
            }
          }

          if (!valid) {
            continue;
          }

          // Favor clean intersections, direction variety, and subtle organic spread
          const isDiagonal = dRow !== 0 && dCol !== 0;
          const varietyBonus = Math.max(0, 4 - dirUsage[dirIndex]) * 2.2;
          const diagonalBalance = isDiagonal ? 1.5 : 2.1;
          const intersectionBonus =
            intersections === 0 ? 0 : intersections === 1 ? 11 : intersections === 2 ? 17 : 12;
          const score = intersectionBonus + varietyBonus + diagonalBalance + rng() * 6.5;

          candidates.push({
            row,
            col,
            dRow,
            dCol,
            dirIndex,
            score,
          });
        }
      }
    }

    if (candidates.length === 0) {
      unplacedIds.push(item.entryId);
      continue;
    }

    // Pick best candidate among top choices
    candidates.sort((a, b) => b.score - a.score);
    const topSlice = Math.min(candidates.length, 3);
    const chosen = candidates[Math.floor(rng() * topSlice)];

    const cells: GridCellCoord[] = [];
    for (let step = 0; step < len; step += 1) {
      const r = chosen.row + chosen.dRow * step;
      const c = chosen.col + chosen.dCol * step;
      if (board[r][c] === word[step]) {
        totalIntersections += 1;
      }
      board[r][c] = word[step];
      cells.push({ row: r, col: c });
    }

    dirUsage[chosen.dirIndex] += 1;
    placements.push({
      entryId: item.entryId,
      index: item.index,
      word,
      clue: item.clue,
      startRow: chosen.row,
      startCol: chosen.col,
      endRow: chosen.row + chosen.dRow * (len - 1),
      endCol: chosen.col + chosen.dCol * (len - 1),
      dRow: chosen.dRow,
      dCol: chosen.dCol,
      cells,
    });
  }

  return { board, placements, unplacedIds, totalIntersections };
}

export function generateWordSearchPuzzle(
  entries: ClueEntry[],
  gridSizeOption: GridSizeOption,
  difficulty: DifficultyLevel,
  gridSeed: number
): GeneratedPuzzle {
  const size = resolveGridSize(entries, gridSizeOption);
  const directions = DIRECTIONS_BY_DIFFICULTY[difficulty];

  const emptyWordIds: string[] = [];
  const tooLongIds: string[] = [];
  const prepared: PreparedEntry[] = [];

  entries.forEach((entry, idx) => {
    const clean = normalizeAnswerWord(entry.word);
    if (clean.length === 0) {
      emptyWordIds.push(entry.id);
      return;
    }
    if (clean.length > size) {
      tooLongIds.push(entry.id);
      return;
    }
    prepared.push({
      entryId: entry.id,
      index: idx + 1,
      word: clean,
      clue: entry.clue.trim(),
    });
  });

  const seedSignature = `${gridSeed}|${size}|${difficulty}|${prepared
    .map((p) => p.word)
    .join(',')}`;
  const baseSeed = hashSeed(seedSignature);

  let bestAttempt: ReturnType<typeof attemptGridBuild> | null = null;
  const maxAttempts = 6;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const rng = createMulberry32(baseSeed + attempt * 7919);
    const result = attemptGridBuild(prepared, size, directions, rng);

    if (
      bestAttempt === null ||
      result.placements.length > bestAttempt.placements.length ||
      (result.placements.length === bestAttempt.placements.length &&
        result.totalIntersections > bestAttempt.totalIntersections)
    ) {
      bestAttempt = result;
    }

    if (result.unplacedIds.length === 0 && result.totalIntersections >= Math.min(4, prepared.length)) {
      break;
    }
  }

  const chosen = bestAttempt ?? {
    board: Array.from({ length: size }, () => Array.from({ length: size }, () => null)),
    placements: [],
    unplacedIds: [],
    totalIntersections: 0,
  };

  // Fill empty cells deterministically
  const fillRng = createMulberry32(baseSeed ^ 0x9e3779b9);
  const grid: string[][] = chosen.board.map((row) =>
    row.map((cell) => {
      if (cell !== null) {
        return cell;
      }
      const idx = Math.floor(fillRng() * FILLER_ALPHABET.length);
      return FILLER_ALPHABET[idx];
    })
  );

  // Restore original clue numbering order
  const placements = [...chosen.placements].sort((a, b) => a.index - b.index);

  return {
    size,
    grid,
    placements,
    unplacedIds: [...tooLongIds, ...chosen.unplacedIds],
    emptyWordIds,
    tooLongIds,
  };
}

export function getDirectionInstruction(
  difficulty: DifficultyLevel,
  includeAnswerKey: boolean
): string {
  const directionCopy =
    difficulty === 'easy'
      ? 'Words run across and down, never diagonally or backwards.'
      : difficulty === 'standard'
        ? 'Words run across, down and diagonally, never backwards.'
        : 'Words run in all directions—across, down, diagonally, and backwards.';

  return includeAnswerKey
    ? `Solve each clue, then find the answer in the grid. ${directionCopy} The answer key is on page 2.`
    : `Solve each clue, then find the answer in the grid. ${directionCopy}`;
}

/**
 * Parse multi-line bulk input like:
 *   SNICKERDOODLE: Grandma's cookie that never survives the afternoon
 *   MITTENS - Maddie always loses exactly one of these
 */
export function parseBulkClueText(rawText: string): ClueEntry[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .slice(0, MAX_CLUE_ENTRIES);

  const parsed: ClueEntry[] = [];

  lines.forEach((rawLine, idx) => {
    // Strip optional leading list numbering like "1. " or "1) "
    const line = rawLine.replace(/^\d+[.)]\s*/, '');
    let wordPart = '';
    let cluePart = '';

    const tabSplit = line.indexOf('\t');
    const colonSplit = line.indexOf(':');
    const pipeSplit = line.indexOf('|');
    const dashMatch = line.match(/\s+[—–-]\s+/);

    if (colonSplit > 0) {
      wordPart = line.slice(0, colonSplit).trim();
      cluePart = line.slice(colonSplit + 1).trim();
    } else if (tabSplit > 0) {
      wordPart = line.slice(0, tabSplit).trim();
      cluePart = line.slice(tabSplit + 1).trim();
    } else if (pipeSplit > 0) {
      wordPart = line.slice(0, pipeSplit).trim();
      cluePart = line.slice(pipeSplit + 1).trim();
    } else if (dashMatch && typeof dashMatch.index === 'number' && dashMatch.index > 0) {
      wordPart = line.slice(0, dashMatch.index).trim();
      cluePart = line.slice(dashMatch.index + dashMatch[0].length).trim();
    } else {
      wordPart = line;
      cluePart = '';
    }

    const cleanWord = normalizeAnswerWord(wordPart);
    const cleanClue = cluePart.slice(0, MAX_CLUE_LENGTH);

    if (cleanWord.length > 0 || cleanClue.length > 0) {
      parsed.push({
        id: `clue-${Date.now()}-${idx + 1}`,
        word: cleanWord,
        clue: cleanClue,
      });
    }
  });

  return parsed;
}

export function formatEntriesAsBulkText(entries: ClueEntry[]): string {
  return entries
    .map((entry) => {
      const word = entry.word.trim();
      const clue = entry.clue.trim();
      if (word && clue) {
        return `${word}: ${clue}`;
      }
      return word || clue;
    })
    .filter((line) => line.length > 0)
    .join('\n');
}

/**
 * Deterministic proportional character-width estimator for PDF-safe SVG wrapping.
 * Avoids <foreignObject> so svg2pdf.js exports match the preview faithfully.
 */
function estimateCharWidth(ch: string, isSerif: boolean): number {
  if (ch === ' ') return isSerif ? 0.27 : 0.29;
  if ("ilIjtfr1.,;:'!|()".includes(ch)) return isSerif ? 0.33 : 0.34;
  if ('mwMW@'.includes(ch)) return isSerif ? 0.84 : 0.86;
  if ('ABCDEFGHKNOPQRSTUVXYZ'.includes(ch)) return isSerif ? 0.68 : 0.72;
  if ('023456789'.includes(ch)) return isSerif ? 0.56 : 0.58;
  if ('-–—'.includes(ch)) return isSerif ? 0.42 : 0.46;
  return isSerif ? 0.49 : 0.56;
}

export function estimateTextWidthPt(
  text: string,
  fontSize: number,
  isSerif = false
): number {
  let units = 0;
  for (let i = 0; i < text.length; i += 1) {
    units += estimateCharWidth(text[i], isSerif);
  }
  return units * fontSize;
}

export function wrapSvgText(
  text: string,
  maxWidthPt: number,
  fontSize: number,
  isSerif = false,
  maxLines = 3
): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return [''];
  }

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (estimateTextWidthPt(candidate, fontSize, isSerif) <= maxWidthPt || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) {
        break;
      }
    }
  }

  if (lines.length < maxLines && current) {
    lines.push(current);
  }

  // If remaining words exist after reaching maxLines, append them and clamp gracefully
  const consumedWordCount = lines
    .join(' ')
    .split(' ')
    .filter(Boolean).length;
  if (consumedWordCount < words.length) {
    const lastIdx = lines.length - 1;
    const remainder = words.slice(consumedWordCount).join(' ');
    let combined = `${lines[lastIdx]} ${remainder}`.trim();
    while (
      combined.length > 4 &&
      estimateTextWidthPt(`${combined}…`, fontSize, isSerif) > maxWidthPt
    ) {
      combined = combined.slice(0, -1).trimEnd();
    }
    lines[lastIdx] = `${combined}…`;
  }

  return lines;
}
