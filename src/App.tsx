import { useCallback, useEffect, useState } from 'react';
import { ControlSidebar } from './components/ControlSidebar';
import { ExportModal } from './components/ExportModal';
import { GuideModal } from './components/GuideModal';
import { PreviewStage } from './components/PreviewStage';
import { TopBar } from './components/TopBar';
import { CURATED_PRESETS, DEFAULT_COPY, FONT_MAP } from './data/presets';
import type {
  ClampConfig,
  PreviewLayout,
  SpecimenCopy,
  ThemeMode,
  TypeRoleSettings,
  TypographyState,
  ViewportMode,
} from './types/typography';
import { areSpecimenFontsLoaded, loadSpecimenFonts } from './utils/fontLoader';

const SAVED_STORAGE_KEY = 'typespecimen_saved_pairings_v1';
const WELCOME_STORAGE_KEY = 'typespecimen_welcome_dismissed_v1';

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

export function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [activeLayout, setActiveLayout] = useState<PreviewLayout>('gallery');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);
  const [welcomeDismissed, setWelcomeDismissed] =
    useState<boolean>(readWelcomeDismissed);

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

  const handleApplyFromGallery = useCallback((presetId: string) => {
    setActivePresetId(presetId);
    setTypography(clonePresetTypography(presetId));
    setActiveLayout('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleSave = useCallback((presetId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(presetId)
        ? prev.filter((id) => id !== presetId)
        : [...prev, presetId];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors in restricted environments
      }
      return next;
    });
  }, []);

  const handleSwapFonts = useCallback(() => {
    setTypography((prev) => {
      const nextHeadingFamily = prev.body.family;
      const nextBodyFamily = prev.heading.family;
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
  }, []);

  const handleResetPreset = useCallback(() => {
    setTypography(clonePresetTypography(activePresetId));
  }, [activePresetId]);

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

  return (
    <div className="ts-app">
      <TopBar
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
        viewport={viewport}
        onChangeViewport={setViewport}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={handleToggleSidebar}
        onOpenExport={() => setExportOpen(true)}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <div className="ts-workspace">
        <ControlSidebar
          open={sidebarOpen}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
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
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onApplyFromGallery={handleApplyFromGallery}
          viewport={viewport}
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
      />

      <GuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        welcomeDismissed={welcomeDismissed}
        onShowWelcomeAgain={handleShowWelcomeAgain}
        onOpenGallery={() => setActiveLayout('gallery')}
      />
    </div>
  );
}

export default App;
