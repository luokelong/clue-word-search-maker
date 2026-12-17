export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'festive-holiday'
  | 'classic-press'
  | 'modern-warm';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type GridSizeOption = 'auto' | 13 | 15 | 17;

export type DifficultyLevel = 'easy' | 'standard' | 'challenge';

export interface ClueEntry {
  id: string;
  word: string;
  clue: string;
}

export interface GridCellCoord {
  row: number;
  col: number;
}

export interface PlacedWord {
  entryId: string;
  index: number;
  word: string;
  clue: string;
  startRow: number;
  startCol: number;
  endRow: number;
  endCol: number;
  dRow: number;
  dCol: number;
  cells: GridCellCoord[];
}

export interface GeneratedPuzzle {
  size: number;
  grid: string[][];
  placements: PlacedWord[];
  unplacedIds: string[];
  emptyWordIds: string[];
  tooLongIds: string[];
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
