import { useCallback, useEffect, useState } from 'react';
import { ControlSidebar } from './components/ControlSidebar';
import { ExportModal } from './components/ExportModal';
import { PreviewStage } from './components/PreviewStage';
import { TopBar } from './components/TopBar';
import { CURATED_PRESETS, DEFAULT_COPY } from './data/presets';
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

export function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [activeLayout, setActiveLayout] = useState<PreviewLayout>('hero');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [exportOpen, setExportOpen] = useState<boolean>(false);

  const [activePresetId, setActivePresetId] = useState<string>(
    CURATED_PRESETS[0].id
  );
  const [typography, setTypography] = useState<TypographyState>(() =>
    clonePresetTypography(CURATED_PRESETS[0].id)
  );
  const [copy, setCopy] = useState<SpecimenCopy>(DEFAULT_COPY);
  const [stageWidthPx, setStageWidthPx] = useState<number>(1120);
  const [loadedPairingKey, setLoadedPairingKey] = useState<string>('');

  const pairingKey = `${typography.heading.family}|${typography.body.family}`;
  const isFontLoading =
    loadedPairingKey !== pairingKey &&
    !areSpecimenFontsLoaded([typography.heading.family, typography.body.family]);

  // Sync theme attribute on <html> for clean Paper / Obsidian transitions
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Dynamically load active Google Fonts pairing on demand with smooth FOUT fade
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

  // Preload crisp monospace UI font on first mount for clean code/metric readouts
  useEffect(() => {
    loadSpecimenFonts(['IBM Plex Mono']);
  }, []);

  const handleToggleSidebar = useCallback(() => {
    if (window.innerWidth <= 960) {
      setMobileDrawerOpen((prev) => !prev);
    } else {
      setSidebarOpen((prev) => !prev);
    }
  }, []);

  const handleSelectPreset = useCallback((presetId: string) => {
    setActivePresetId(presetId);
    setTypography(clonePresetTypography(presetId));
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
      />

      <div className="ts-workspace">
        <ControlSidebar
          open={sidebarOpen}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
          typography={typography}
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
          viewport={viewport}
          stageWidthPx={stageWidthPx}
          onStageWidthChange={setStageWidthPx}
          isFontLoading={isFontLoading}
          onOpenExport={() => setExportOpen(true)}
        />
      </div>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        typography={typography}
        theme={theme}
      />
    </div>
  );
}

export default App;
