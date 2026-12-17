import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ClipboardPaste,
  Download,
  List,
  Loader2,
  Lock,
  Plus,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { THEME_OPTIONS, WordSearchCanvas } from './components/WordSearchCanvas';
import type {
  ClueEntry,
  DifficultyLevel,
  GridSizeOption,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  DEV_PREVIEW_FALLBACK_TIMEOUT_MS,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';
import {
  DEFAULT_CLUE_ENTRIES,
  MAX_CLUE_ENTRIES,
  MAX_CLUE_LENGTH,
  MAX_WORD_LENGTH,
  formatEntriesAsBulkText,
  generateWordSearchPuzzle,
  normalizeAnswerWord,
  parseBulkClueText,
} from './utils/wordSearchEngine';

interface PuzzleFormState extends Record<string, unknown> {
  kicker: string;
  title: string;
  subtitle: string;
  entries: ClueEntry[];
  gridSize: GridSizeOption;
  difficulty: DifficultyLevel;
  showLetterCounts: boolean;
  includeAnswerKey: boolean;
  gridSeed: number;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'clue-word-search-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_FORM_STATE: PuzzleFormState = {
  kicker: 'HOLIDAY GREETINGS',
  title: 'The Miller Family Holiday',
  subtitle: 'Clues from our cozy, chaotic year',
  entries: DEFAULT_CLUE_ENTRIES,
  gridSize: 'auto',
  difficulty: 'standard',
  showLetterCounts: true,
  includeAnswerKey: true,
  gridSeed: 1,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_GRID_SIZES = new Set<GridSizeOption>(['auto', 13, 15, 17]);
const VALID_DIFFICULTIES = new Set<DifficultyLevel>(['easy', 'standard', 'challenge']);

const DIFFICULTY_META: Record<DifficultyLevel, { label: string; hint: string }> = {
  easy: {
    label: 'Easy',
    hint: 'Across and down only (no diagonals or backwards).',
  },
  standard: {
    label: 'Standard',
    hint: 'Across, down, and diagonal forward (never backwards).',
  },
  challenge: {
    label: 'Challenge',
    hint: 'All 8 directions including diagonals and backwards.',
  },
};

function sanitizeEntries(raw: unknown, fallback: ClueEntry[]): ClueEntry[] {
  if (!Array.isArray(raw) || raw.length === 0) {
    return fallback;
  }

  const sanitized: ClueEntry[] = [];
  for (let i = 0; i < raw.length && sanitized.length < MAX_CLUE_ENTRIES; i += 1) {
    const item = raw[i];
    if (!item || typeof item !== 'object') {
      continue;
    }
    const rec = item as Record<string, unknown>;
    const id =
      typeof rec.id === 'string' && rec.id.trim().length > 0
        ? rec.id.slice(0, 48)
        : `clue-restored-${i + 1}`;
    const word =
      typeof rec.word === 'string'
        ? rec.word.slice(0, MAX_WORD_LENGTH + 6)
        : '';
    const clue =
      typeof rec.clue === 'string' ? rec.clue.slice(0, MAX_CLUE_LENGTH) : '';
    sanitized.push({ id, word, clue });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: PuzzleFormState
): PuzzleFormState {
  const kicker =
    typeof raw.kicker === 'string' ? raw.kicker.slice(0, 40) : defaults.kicker;
  const title =
    typeof raw.title === 'string' ? raw.title.slice(0, 60) : defaults.title;
  const subtitle =
    typeof raw.subtitle === 'string' ? raw.subtitle.slice(0, 90) : defaults.subtitle;
  const entries = sanitizeEntries(raw.entries, defaults.entries);
  const gridSize: GridSizeOption = VALID_GRID_SIZES.has(raw.gridSize as GridSizeOption)
    ? (raw.gridSize as GridSizeOption)
    : defaults.gridSize;
  const difficulty: DifficultyLevel = VALID_DIFFICULTIES.has(
    raw.difficulty as DifficultyLevel
  )
    ? (raw.difficulty as DifficultyLevel)
    : defaults.difficulty;
  const showLetterCounts =
    typeof raw.showLetterCounts === 'boolean'
      ? raw.showLetterCounts
      : defaults.showLetterCounts;
  const includeAnswerKey =
    typeof raw.includeAnswerKey === 'boolean'
      ? raw.includeAnswerKey
      : defaults.includeAnswerKey;
  const gridSeed =
    typeof raw.gridSeed === 'number' && Number.isFinite(raw.gridSeed)
      ? Math.max(1, Math.floor(raw.gridSeed))
      : defaults.gridSeed;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    kicker,
    title,
    subtitle,
    entries,
    gridSize,
    difficulty,
    showLetterCounts,
    includeAnswerKey,
    gridSeed,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    kicker,
    title,
    subtitle,
    entries,
    gridSize,
    difficulty,
    showLetterCounts,
    includeAnswerKey,
    gridSeed,
    paperSize,
    themeId,
  } = formState;

  const pageCount = includeAnswerKey ? 2 : 1;

  const updateFormField = useCallback(
    <K extends keyof PuzzleFormState>(field: K, value: PuzzleFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  // Bulk paste inline drawer state
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [bulkDraft, setBulkDraft] = useState('');

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const puzzle = useMemo(
    () => generateWordSearchPuzzle(entries, gridSize, difficulty, gridSeed),
    [entries, gridSize, difficulty, gridSeed]
  );

  const unplacedSet = useMemo(() => new Set(puzzle.unplacedIds), [puzzle.unplacedIds]);
  const tooLongSet = useMemo(() => new Set(puzzle.tooLongIds), [puzzle.tooLongIds]);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    setIsBulkMode(false);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored default holiday clue puzzle, US Letter paper size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const handleShuffleGrid = useCallback(() => {
    setFormState((prev) => ({ ...prev, gridSeed: prev.gridSeed + 1 }));
    showToast({
      tone: 'info',
      title: 'Grid shuffled',
      detail: 'Generated a fresh letter layout while keeping all your clues intact.',
    });
  }, [setFormState, showToast]);

  const handleEntryChange = useCallback(
    (entryId: string, field: 'word' | 'clue', value: string) => {
      const nextValue =
        field === 'word'
          ? value.toUpperCase().replace(/[^A-Z\s-]/g, '').slice(0, MAX_WORD_LENGTH + 4)
          : value.slice(0, MAX_CLUE_LENGTH);

      setFormState((prev) => ({
        ...prev,
        entries: prev.entries.map((entry) =>
          entry.id === entryId ? { ...entry, [field]: nextValue } : entry
        ),
      }));
    },
    [setFormState]
  );

  const handleAddEntry = useCallback(() => {
    setFormState((prev) => {
      if (prev.entries.length >= MAX_CLUE_ENTRIES) {
        return prev;
      }
      return {
        ...prev,
        entries: [
          ...prev.entries,
          {
            id: `clue-${Date.now()}-${prev.entries.length + 1}`,
            word: '',
            clue: '',
          },
        ],
      };
    });
  }, [setFormState]);

  const handleRemoveEntry = useCallback(
    (entryId: string) => {
      setFormState((prev) => {
        if (prev.entries.length <= 1) {
          return prev;
        }
        return {
          ...prev,
          entries: prev.entries.filter((entry) => entry.id !== entryId),
        };
      });
    },
    [setFormState]
  );

  const handleToggleBulkMode = useCallback(() => {
    setIsBulkMode((prev) => {
      if (!prev) {
        setBulkDraft(formatEntriesAsBulkText(entries));
      }
      return !prev;
    });
  }, [entries]);

  const handleApplyBulkPaste = useCallback(() => {
    const parsed = parseBulkClueText(bulkDraft);
    if (parsed.length === 0) {
      showToast({
        tone: 'error',
        title: 'No clues found',
        detail: 'Enter at least one line formatted as WORD: Clue text.',
      });
      return;
    }
    setFormState((prev) => ({
      ...prev,
      entries: parsed,
    }));
    setIsBulkMode(false);
    showToast({
      tone: 'success',
      title: 'Clue list updated',
      detail: `Imported ${parsed.length} ${parsed.length === 1 ? 'clue' : 'clues'} into your puzzle.`,
    });
  }, [bulkDraft, setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(title);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const isUnbridgedDevIframe =
          result.mode === 'iframe' && import.meta.env.DEV && !hasReceivedHostInit();
        const fallbackTimeoutMs = isUnbridgedDevIframe
          ? DEV_PREVIEW_FALLBACK_TIMEOUT_MS
          : EXPORT_FALLBACK_TIMEOUT_MS;

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, fallbackTimeoutMs);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Puzzle Header */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Puzzle Header
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="puzzle-kicker" className="text-xs font-medium text-slate-700">
              Top Kicker (Optional)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {kicker.length}/40
            </span>
          </div>
          <input
            id="puzzle-kicker"
            type="text"
            value={kicker}
            maxLength={40}
            onChange={(e) => updateFormField('kicker', e.target.value)}
            placeholder="HOLIDAY GREETINGS"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="puzzle-title" className="text-xs font-medium text-slate-700">
              Puzzle Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {title.length}/60
            </span>
          </div>
          <input
            id="puzzle-title"
            type="text"
            value={title}
            maxLength={60}
            onChange={(e) => updateFormField('title', e.target.value)}
            placeholder="The Miller Family Holiday"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="puzzle-subtitle" className="text-xs font-medium text-slate-700">
              Subtitle
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {subtitle.length}/90
            </span>
          </div>
          <input
            id="puzzle-subtitle"
            type="text"
            value={subtitle}
            maxLength={90}
            onChange={(e) => updateFormField('subtitle', e.target.value)}
            placeholder="Clues from our cozy, chaotic year"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Clues & Hidden Words */}
      <section aria-labelledby="section-clues" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <h2 id="section-clues" className="text-xs font-semibold text-slate-900 whitespace-nowrap">
              2. Clues &amp; Hidden Words
            </h2>
            <span className="text-[11px] text-slate-400 font-mono font-tabular whitespace-nowrap">
              {puzzle.placements.length}/{entries.length}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleBulkMode}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1.5 py-0.5"
          >
            {isBulkMode ? (
              <>
                <List className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Row Editor</span>
              </>
            ) : (
              <>
                <ClipboardPaste className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Bulk Paste</span>
              </>
            )}
          </button>
        </div>

        {puzzle.unplacedIds.length > 0 && !isBulkMode ? (
          <div
            role="status"
            className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-900"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-snug">
              {puzzle.unplacedIds.length}{' '}
              {puzzle.unplacedIds.length === 1 ? 'word could' : 'words could'} not fit in the{' '}
              {puzzle.size} × {puzzle.size} grid. Try <strong>Shuffle Grid</strong> or choose a larger grid size.
            </p>
          </div>
        ) : null}

        {isBulkMode ? (
          <div className="space-y-2.5">
            <p className="text-xs text-slate-500 leading-relaxed">
              Paste up to {MAX_CLUE_ENTRIES} lines using{' '}
              <span className="font-mono text-slate-700">WORD: Clue text</span> (also supports{' '}
              <span className="font-mono text-slate-700">-</span>,{' '}
              <span className="font-mono text-slate-700">|</span>, or tab).
            </p>
            <textarea
              aria-label="Bulk paste words and clues"
              value={bulkDraft}
              onChange={(e) => setBulkDraft(e.target.value)}
              rows={9}
              placeholder={`SNICKERDOODLE: Grandma's cookie that never survives the afternoon\nMITTENS: Maddie always loses exactly one of these`}
              className="w-full px-3 py-2.5 text-base lg:text-xs font-mono leading-relaxed text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-y"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleApplyBulkPaste}
                className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                Apply List
              </button>
              <button
                type="button"
                onClick={() => setIsBulkMode(false)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white text-slate-700 border border-slate-300 text-xs font-medium hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-white overflow-hidden">
              {entries.map((entry, idx) => {
                const cleanWord = normalizeAnswerWord(entry.word);
                const isTooLong = tooLongSet.has(entry.id);
                const isUnplaced = !isTooLong && unplacedSet.has(entry.id);

                return (
                  <div key={entry.id} className="p-2.5 space-y-1.5 bg-white">
                    <div className="flex items-center gap-2">
                      <span className="w-5 text-right text-xs font-semibold text-slate-400 font-tabular shrink-0">
                        {idx + 1}.
                      </span>
                      <input
                        type="text"
                        aria-label={`Answer word ${idx + 1}`}
                        value={entry.word}
                        onChange={(e) => handleEntryChange(entry.id, 'word', e.target.value)}
                        placeholder="ANSWER"
                        className="flex-1 min-w-0 min-h-[36px] px-2.5 py-1 text-base lg:text-xs font-mono font-semibold uppercase tracking-wide text-slate-900 bg-slate-50/80 border border-slate-200 rounded-lg placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                      />
                      <span
                        className="text-[11px] text-slate-400 font-mono font-tabular w-7 text-right shrink-0"
                        title="Letter count placed in grid"
                      >
                        ({cleanWord.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveEntry(entry.id)}
                        disabled={entries.length <= 1}
                        aria-label={`Remove clue ${idx + 1}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0 focus-visible:outline-2 focus-visible:outline-slate-900"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="pl-7">
                      <input
                        type="text"
                        aria-label={`Clue ${idx + 1}`}
                        value={entry.clue}
                        maxLength={MAX_CLUE_LENGTH}
                        onChange={(e) => handleEntryChange(entry.id, 'clue', e.target.value)}
                        placeholder="Write the clue players solve..."
                        className="w-full min-h-[36px] px-2.5 py-1 text-base lg:text-xs text-slate-700 bg-white border border-slate-200 rounded-lg placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                      />
                    </div>

                    {isTooLong ? (
                      <p className="pl-7 text-[11px] text-amber-700 leading-snug">
                        Exceeds {puzzle.size} letters — select a larger grid or shorten this word.
                      </p>
                    ) : isUnplaced ? (
                      <p className="pl-7 text-[11px] text-amber-700 leading-snug">
                        Could not fit cleanly — try Shuffle Grid or a larger grid.
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAddEntry}
                disabled={entries.length >= MAX_CLUE_ENTRIES}
                className="flex-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-50 hover:border-slate-400 disabled:opacity-45 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Add Clue ({entries.length}/{MAX_CLUE_ENTRIES})</span>
              </button>

              <button
                type="button"
                onClick={handleShuffleGrid}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-semibold hover:bg-slate-50 hover:border-slate-400 transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
              >
                <Shuffle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Shuffle Grid</span>
              </button>
            </div>
          </>
        )}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Grid & Answer Key */}
      <section aria-labelledby="section-grid" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-grid" className="text-xs font-semibold text-slate-900">
            3. Grid &amp; Answer Key
          </h2>
          <span className="text-[11px] text-slate-500 font-mono font-tabular whitespace-nowrap">
            Active · {puzzle.size} × {puzzle.size}
          </span>
        </div>

        {/* Grid Size */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Grid Size</span>
          <div
            role="group"
            aria-label="Grid size"
            className="grid grid-cols-4 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(['auto', 13, 15, 17] as GridSizeOption[]).map((sizeOpt) => {
              const isSelected = gridSize === sizeOpt;
              const label = sizeOpt === 'auto' ? 'Auto' : `${sizeOpt}×${sizeOpt}`;
              return (
                <button
                  key={String(sizeOpt)}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('gridSize', sizeOpt)}
                  className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium font-tabular whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Direction Difficulty */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Word Directions</span>
          <div
            role="group"
            aria-label="Word direction difficulty"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(['easy', 'standard', 'challenge'] as DifficultyLevel[]).map((level) => {
              const isSelected = difficulty === level;
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('difficulty', level)}
                  className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {DIFFICULTY_META[level].label}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 leading-snug">
            {DIFFICULTY_META[difficulty].hint}
          </p>
        </div>

        {/* Toggle Options */}
        <div className="space-y-2 pt-0.5">
          <label className="flex items-center justify-between gap-3 min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-900 block">
                Show letter counts
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Displays word length after each clue, e.g. (7)
              </span>
            </div>
            <input
              type="checkbox"
              checked={showLetterCounts}
              onChange={(e) => updateFormField('showLetterCounts', e.target.checked)}
              className="w-4 h-4 rounded accent-slate-900 cursor-pointer shrink-0"
            />
          </label>

          <label className="flex items-center justify-between gap-3 min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="min-w-0">
              <span className="text-xs font-medium text-slate-900 block">
                Include Page 2 Answer Key
              </span>
              <span className="text-[11px] text-slate-500 block leading-snug">
                Adds a highlighted solution grid &amp; solved clue list
              </span>
            </div>
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => updateFormField('includeAnswerKey', e.target.checked)}
              className="w-4 h-4 rounded accent-slate-900 cursor-pointer shrink-0"
            />
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 24–65 lb (90–176 gsm) paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; so the letter grid,
          36 pt safe margins, and decorative borders stay sharp and balanced.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Single-Sided for Answer Key
          </strong>
          When Page 2 Answer Key is enabled, print single-sided (or print Page 1 only for guests)
          so players don&rsquo;t spot the highlighted solutions on the back.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp Vector Output
          </strong>
          Every grid letter, numbered clue, and festive illustration exports as scalable vector
          graphics—staying razor-sharp on home inkjets and laser printers alike.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Clue Word Search Maker"
      toolSubtitle="100% vector printable puzzle & answer key"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <WordSearchCanvas
          kicker={kicker}
          title={title}
          subtitle={subtitle}
          entries={entries}
          puzzle={puzzle}
          difficulty={difficulty}
          showLetterCounts={showLetterCounts}
          includeAnswerKey={includeAnswerKey}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
