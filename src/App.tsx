import { Check } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ControlSidebar } from './components/ControlSidebar';
import { ExportModal } from './components/ExportModal';
import { GuideModal } from './components/GuideModal';
import { LandingView } from './components/LandingView';
import { PreviewStage } from './components/PreviewStage';
import { TopBar } from './components/TopBar';
import {
  CURATED_PRESETS,
  DEFAULT_COPY,
  FONT_MAP,
  PAIRING_CATEGORIES,
  PAIRING_STRUCTURES,
} from './data/presets';
import type {
  ClampConfig,
  PairingCategoryId,
  PairingStructure,
  PreviewLayout,
  SpecimenCopy,
  ThemeMode,
  TypePreset,
  TypeRoleSettings,
  TypographyState,
  ViewportMode,
} from './types/typography';
import { generateCssExport } from './utils/codeExport';
import { areSpecimenFontsLoaded, loadSpecimenFonts } from './utils/fontLoader';

export type SidebarSortMode = 'grouped' | 'alpha' | 'saved';

const SAVED_STORAGE_KEY = 'typespecimen_saved_pairings_v1';
const WELCOME_STORAGE_KEY = 'typespecimen_welcome_dismissed_v1';
const VIEWPORT_ORDER: ViewportMode[] = ['desktop', 'tablet', 'mobile'];

function readWelcomeDismissed(): boolean {
  try {
    return window.localStorage.getItem(WELCOME_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function readSavedPairings(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

function clonePresetTypography(presetId: string): TypographyState {
  const preset =
    CURATED_PRESETS.find((p) => p.id === presetId) ?? CURATED_PRESETS[0];
  return {
    heading: {
      ...preset.heading,
      clamp: { ...preset.heading.clamp },
    },
    body: {
      ...preset.body,
      clamp: { ...preset.body.clamp },
    },
  };
}

function snapWeight(family: string, desiredWeight: number): number {
  const weights = FONT_MAP[family]?.weights ?? [400];
  return weights.reduce((prev, curr) =>
    Math.abs(curr - desiredWeight) < Math.abs(prev - desiredWeight) ? curr : prev
  );
}

async function copyTextToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

export function App() {
  const [view, setView] = useState<'landing' | 'studio'>('landing');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [activeLayout, setActiveLayout] = useState<PreviewLayout>('gallery');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);
  const [welcomeDismissed, setWelcomeDismissed] =
    useState<boolean>(readWelcomeDismissed);

  // Single unified filter & sort state shared across Sidebar & Gallery
  const [selectedCategory, setSelectedCategory] =
    useState<PairingCategoryId>('all');
  const [selectedStructure, setSelectedStructure] =
    useState<PairingStructure>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<SidebarSortMode>('grouped');

  const [activePresetId, setActivePresetId] = useState<string>(
    CURATED_PRESETS[0].id
  );
  const [savedIds, setSavedIds] = useState<string[]>(readSavedPairings);
  const [typography, setTypography] = useState<TypographyState>(() =>
    clonePresetTypography(CURATED_PRESETS[0].id)
  );
  const [copy, setCopy] = useState<SpecimenCopy>(DEFAULT_COPY);
  const [stageWidthPx, setStageWidthPx] = useState<number>(1080);
  const [loadedPairingKey, setLoadedPairingKey] = useState<string>('');

  // Floating toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const filteredPresets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CURATED_PRESETS.filter((preset) => {
      if (selectedCategory === 'saved' || sortMode === 'saved') {
        if (!savedIds.includes(preset.id)) return false;
      }
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'saved' &&
        preset.category !== selectedCategory
      ) {
        return false;
      }
      if (selectedStructure !== 'all' && preset.structure !== selectedStructure) {
        return false;
      }
      if (!q) return true;

      const catMeta = PAIRING_CATEGORIES.find((c) => c.id === preset.category);
      const haystack = [
        preset.name,
        preset.subtitle,
        preset.useCase,
        preset.sampleTitle,
        preset.heading.family,
        preset.body.family,
        catMeta?.label ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortMode === 'alpha') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [selectedCategory, selectedStructure, searchQuery, sortMode, savedIds]);

  // Single unified human-readable live count string
  const filterSummary = useMemo(() => {
    const total = CURATED_PRESETS.length;
    const count = filteredPresets.length;
    const parts: string[] = [];

    if (selectedCategory !== 'all') {
      const catLabel =
        PAIRING_CATEGORIES.find((c) => c.id === selectedCategory)?.shortLabel ??
        selectedCategory;
      parts.push(catLabel);
    }
    if (selectedStructure !== 'all') {
      const structLabel =
        PAIRING_STRUCTURES.find((s) => s.id === selectedStructure)?.label ??
        selectedStructure;
      parts.push(structLabel);
    }
    if (searchQuery.trim()) {
      parts.push(`"${searchQuery.trim()}"`);
    }

    if (parts.length === 0 && sortMode !== 'saved') {
      return `${total} pairings`;
    }
    if (sortMode === 'saved' && selectedCategory === 'all') {
      return `${count} of ${total} saved`;
    }
    return `${count} of ${total} in ${parts.join(' · ')}`;
  }, [
    filteredPresets.length,
    selectedCategory,
    selectedStructure,
    searchQuery,
    sortMode,
  ]);

  const pairingKey = `${typography.heading.family}|${typography.body.family}`;
  const isFontLoading =
    loadedPairingKey !== pairingKey &&
    !areSpecimenFontsLoaded([typography.heading.family, typography.body.family]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    const families = [typography.heading.family, typography.body.family];

    loadSpecimenFonts(families).then(() => {
      if (!cancelled) {
        setLoadedPairingKey(pairingKey);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pairingKey, typography.heading.family, typography.body.family]);

  const handleToggleSidebar = useCallback(() => {
    if (window.innerWidth <= 960) {
      setMobileDrawerOpen((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  }, []);

  const handleDismissWelcome = useCallback(() => {
    setWelcomeDismissed(true);
    try {
      window.localStorage.setItem(WELCOME_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleShowWelcomeAgain = useCallback(() => {
    setWelcomeDismissed(false);
    try {
      window.localStorage.removeItem(WELCOME_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSelectPreset = useCallback((presetId: string) => {
    setActivePresetId(presetId);
    setTypography(clonePresetTypography(presetId));
    setActiveLayout((current) => {
      if (current === 'gallery') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return 'hero';
      }
      return current;
    });
  }, []);

  const handleCyclePreset = useCallback((presetId: string) => {
    setActivePresetId(presetId);
    setTypography(clonePresetTypography(presetId));
    const el = document.getElementById(`preset-${presetId}`);
    el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, []);

  const handleApplyFromGallery = useCallback((presetId: string) => {
    setActivePresetId(presetId);
    setTypography(clonePresetTypography(presetId));
    setActiveLayout('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopyPresetCss = useCallback(
    async (preset: TypePreset) => {
      const css = generateCssExport(
        { heading: preset.heading, body: preset.body },
        theme
      );
      await copyTextToClipboard(css);
      showToast(`Copied CSS for ${preset.name} (${preset.subtitle})`);
    },
    [theme, showToast]
  );

  const handleToggleSave = useCallback(
    (presetId: string) => {
      const preset = CURATED_PRESETS.find((p) => p.id === presetId);
      setSavedIds((prev) => {
        const removing = prev.includes(presetId);
        const next = removing
          ? prev.filter((id) => id !== presetId)
          : [...prev, presetId];
        try {
          window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota errors
        }
        if (preset) {
          showToast(
            removing
              ? `Removed ${preset.name} from Saved`
              : `Saved ${preset.name} to favorites`
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const handleSwapFonts = useCallback(() => {
    setTypography((prev) => {
      const nextHeadingFamily = prev.body.family;
      const nextBodyFamily = prev.heading.family;
      showToast(`Swapped to ${nextHeadingFamily} + ${nextBodyFamily}`);
      return {
        heading: {
          ...prev.heading,
          family: nextHeadingFamily,
          weight: snapWeight(nextHeadingFamily, prev.heading.weight),
        },
        body: {
          ...prev.body,
          family: nextBodyFamily,
          weight: snapWeight(nextBodyFamily, prev.body.weight),
        },
      };
    });
  }, [showToast]);

  const handleResetPreset = useCallback(() => {
    setTypography(clonePresetTypography(activePresetId));
    const preset = CURATED_PRESETS.find((p) => p.id === activePresetId);
    showToast(`Reset ${preset?.name ?? 'preset'} to optical defaults`);
  }, [activePresetId, showToast]);

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('all');
    setSelectedStructure('all');
    setSearchQuery('');
    setSortMode('grouped');
  }, []);

  const handleCycleViewport = useCallback(() => {
    setViewport((prev) => {
      const next =
        VIEWPORT_ORDER[(VIEWPORT_ORDER.indexOf(prev) + 1) % VIEWPORT_ORDER.length];
      const label =
        next === 'desktop'
          ? 'Desktop (1080px)'
          : next === 'tablet'
            ? 'Tablet (768px)'
            : 'Mobile (390px)';
      showToast(`Viewport switched to ${label}`);
      return next;
    });
  }, [showToast]);

  const handleUpdateRole = useCallback(
    (role: 'heading' | 'body', patch: Partial<TypeRoleSettings>) => {
      setTypography((prev) => ({
        ...prev,
        [role]: {
          ...prev[role],
          ...patch,
        },
      }));
    },
    []
  );

  const handleUpdateClamp = useCallback(
    (role: 'heading' | 'body', patch: Partial<ClampConfig>) => {
      setTypography((prev) => ({
        ...prev,
        [role]: {
          ...prev[role],
          clamp: {
            ...prev[role].clamp,
            ...patch,
          },
        },
      }));
    },
    []
  );

  const handleUpdateCopy = useCallback((patch: Partial<SpecimenCopy>) => {
    setCopy((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleEnterGallery = useCallback(() => {
    setActiveLayout('gallery');
    setView('studio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleEnterPlayground = useCallback(() => {
    setActiveLayout('hero');
    setView('studio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectLandingTile = useCallback((presetId: string) => {
    setActivePresetId(presetId);
    setTypography(clonePresetTypography(presetId));
    setActiveLayout('hero');
    setView('studio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Global keyboard shortcuts (active in Studio): '/' search, '↑'/'↓' cycle pairings, 'Esc' close
  useEffect(() => {
    if (view !== 'studio') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;

      if (event.key === 'Escape') {
        if (exportOpen) {
          setExportOpen(false);
          return;
        }
        if (guideOpen) {
          setGuideOpen(false);
          return;
        }
        if (mobileDrawerOpen) {
          setMobileDrawerOpen(false);
          return;
        }
        if (target === searchInputRef.current) {
          searchInputRef.current?.blur();
        }
        return;
      }

      if (exportOpen || guideOpen) return;

      if (event.key === '/' && !isEditing && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        if (window.innerWidth <= 960) {
          setMobileDrawerOpen(true);
        } else {
          setSidebarOpen(true);
        }
        window.setTimeout(() => {
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
        }, 40);
        return;
      }

      if (
        (event.key === 'ArrowDown' || event.key === 'ArrowUp') &&
        !isEditing &&
        filteredPresets.length > 0
      ) {
        event.preventDefault();
        const currentIdx = filteredPresets.findIndex(
          (p) => p.id === activePresetId
        );
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        const nextIdx =
          currentIdx === -1
            ? 0
            : (currentIdx + delta + filteredPresets.length) %
              filteredPresets.length;
        handleCyclePreset(filteredPresets[nextIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    view,
    exportOpen,
    guideOpen,
    mobileDrawerOpen,
    filteredPresets,
    activePresetId,
    handleCyclePreset,
  ]);

  if (view === 'landing') {
    return (
      <LandingView
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
        onExploreGallery={handleEnterGallery}
        onOpenPlayground={handleEnterPlayground}
        onSelectTilePreset={handleSelectLandingTile}
      />
    );
  }

  return (
    <div className="ts-app">
      <TopBar
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
        sidebarOpen={sidebarOpen}
        onToggleSidebar={handleToggleSidebar}
        onOpenExport={() => setExportOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
        onGoHome={() => {
          setView('landing');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />

      <div className="ts-workspace">
        <ControlSidebar
          open={sidebarOpen}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          searchInputRef={searchInputRef}
          filteredPresets={filteredPresets}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          sortMode={sortMode}
          onChangeSortMode={setSortMode}
          onResetFilters={handleResetFilters}
          activePresetId={activePresetId}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectPreset={handleSelectPreset}
          typography={typography}
          onSwapFonts={handleSwapFonts}
          onUpdateRole={handleUpdateRole}
          onUpdateClamp={handleUpdateClamp}
          copy={copy}
          onUpdateCopy={handleUpdateCopy}
          onResetPreset={handleResetPreset}
          stageWidthPx={stageWidthPx}
        />

        <PreviewStage
          typography={typography}
          copy={copy}
          activeLayout={activeLayout}
          onChangeLayout={setActiveLayout}
          activePresetId={activePresetId}
          filteredPresets={filteredPresets}
          filterSummary={filterSummary}
          selectedStructure={selectedStructure}
          onSelectStructure={setSelectedStructure}
          onResetFilters={handleResetFilters}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onApplyFromGallery={handleApplyFromGallery}
          onCopyPresetCss={handleCopyPresetCss}
          viewport={viewport}
          onChangeViewport={setViewport}
          onCycleViewport={handleCycleViewport}
          stageWidthPx={stageWidthPx}
          onStageWidthChange={setStageWidthPx}
          isFontLoading={isFontLoading}
          onOpenExport={() => setExportOpen(true)}
          welcomeDismissed={welcomeDismissed}
          onDismissWelcome={handleDismissWelcome}
          onOpenGuide={() => setGuideOpen(true)}
        />
      </div>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        typography={typography}
        theme={theme}
        onNotify={showToast}
      />

      <GuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        welcomeDismissed={welcomeDismissed}
        onShowWelcomeAgain={handleShowWelcomeAgain}
        onOpenGallery={() => setActiveLayout('gallery')}
      />

      {toastMessage && (
        <div
          id="ts-toast"
          className="ts-toast"
          role="status"
          aria-live="polite"
        >
          <Check size={14} strokeWidth={2.2} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
