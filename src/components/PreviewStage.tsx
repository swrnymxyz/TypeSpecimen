import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Monitor, Smartphone, Tablet } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';
import { getFontFallbackStack, getGoogleFontPageUrl } from '../data/presets';
import type {
  BrandColors,
  CustomFontMeta,
  ModularScaleId,
  OpenTypeFeatures,
  PairingStructure,
  PreviewLayout,
  SpecimenCopy,
  TypePreset,
  TypographyState,
  ViewportMode,
} from '../types/typography';
import { formatClampCss, scaleClamp } from '../utils/codeExport';
import {
  buildBrandSurfaceVars,
  buildFontFeatureSettings,
  getScaleMultipliers,
} from '../utils/designTools';
import { ArticlePreview } from './previews/ArticlePreview';
import { ComparePreview } from './previews/ComparePreview';
import { DashboardPreview } from './previews/DashboardPreview';
import { HeroPreview } from './previews/HeroPreview';
import { PairingGallery } from './previews/PairingGallery';
import { PosterPreview } from './previews/PosterPreview';
import { UiCardPreview } from './previews/UiCardPreview';
import { ScrollRevealDemo } from './ScrollRevealDemo';
import { SpecimenWaterfall } from './SpecimenWaterfall';
import { WelcomeBanner } from './WelcomeBanner';

gsap.registerPlugin(ScrollTrigger);

interface PreviewStageProps {
  typography: TypographyState;
  copy: SpecimenCopy;
  activeLayout: PreviewLayout;
  onChangeLayout: (layout: PreviewLayout) => void;
  activePresetId: string;
  filteredPresets: TypePreset[];
  filterSummary: string;
  selectedStructure: PairingStructure;
  onSelectStructure: (structure: PairingStructure) => void;
  onResetFilters: () => void;
  savedIds: string[];
  onToggleSave: (presetId: string) => void;
  onApplyFromGallery: (presetId: string) => void;
  onAdoptPreset: (presetId: string) => void;
  onCopyPresetCss: (preset: TypePreset) => void;
  scaleId: ModularScaleId;
  openType: OpenTypeFeatures;
  brandColors: BrandColors;
  customFonts: CustomFontMeta[];
  viewport: ViewportMode;
  onChangeViewport: (viewport: ViewportMode) => void;
  onCycleViewport: () => void;
  stageWidthPx: number;
  onStageWidthChange: (width: number) => void;
  isFontLoading: boolean;
  onOpenExport: () => void;
  welcomeDismissed: boolean;
  onDismissWelcome: () => void;
  onOpenGuide: () => void;
}

const LAYOUT_TABS: { id: PreviewLayout; label: string }[] = [
  { id: 'gallery', label: 'Gallery' },
  { id: 'hero', label: 'Hero' },
  { id: 'article', label: 'Article' },
  { id: 'cards', label: 'Cards' },
  { id: 'poster', label: 'Poster' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'compare', label: 'Compare' },
];

const VIEWPORTS: { id: ViewportMode; label: string; icon: typeof Monitor }[] = [
  { id: 'desktop', label: 'Desktop', icon: Monitor },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
];

export function PreviewStage({
  typography,
  copy,
  activeLayout,
  onChangeLayout,
  activePresetId,
  filteredPresets,
  filterSummary,
  selectedStructure,
  onSelectStructure,
  onResetFilters,
  savedIds,
  onToggleSave,
  onApplyFromGallery,
  onAdoptPreset,
  onCopyPresetCss,
  scaleId,
  openType,
  brandColors,
  customFonts,
  viewport,
  onChangeViewport,
  onCycleViewport,
  stageWidthPx,
  onStageWidthChange,
  isFontLoading,
  onOpenExport,
  welcomeDismissed,
  onDismissWelcome,
  onOpenGuide,
}: PreviewStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const layoutContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateWidth = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0) {
        onStageWidthChange(rect.width);
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.contentRect.width > 0) {
            onStageWidthChange(entry.contentRect.width);
          }
        }
      });
      observer.observe(node);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [onStageWidthChange]);

  useEffect(() => {
    const contentEl = layoutContentRef.current;
    if (!contentEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentEl,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, layoutContentRef);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [activeLayout]);

  const { heading, body } = typography;
  const mult = getScaleMultipliers(scaleId);
  const customFontNames = new Set(customFonts.map((f) => f.family));

  const specimenVars = {
    '--spec-heading-font': getFontFallbackStack(heading.family),
    '--spec-heading-weight': String(heading.weight),
    '--spec-heading-style': heading.italic ? 'italic' : 'normal',
    '--spec-heading-lh': String(heading.lineHeight),
    '--spec-heading-ls': `${heading.letterSpacing}em`,
    '--spec-heading-transform': heading.textTransform,
    '--spec-display-size': formatClampCss(heading.clamp, 'cqi'),
    '--spec-h1-size': formatClampCss(scaleClamp(heading.clamp, mult.h1), 'cqi'),
    '--spec-h2-size': formatClampCss(scaleClamp(heading.clamp, mult.h2), 'cqi'),
    '--spec-h3-size': formatClampCss(scaleClamp(heading.clamp, mult.h3), 'cqi'),

    '--spec-body-font': getFontFallbackStack(body.family),
    '--spec-body-weight': String(body.weight),
    '--spec-body-style': body.italic ? 'italic' : 'normal',
    '--spec-body-lh': String(body.lineHeight),
    '--spec-body-ls': `${body.letterSpacing}em`,
    '--spec-body-transform': body.textTransform,
    '--spec-body-size': formatClampCss(body.clamp, 'cqi'),

    '--spec-features': buildFontFeatureSettings(openType),
    '--spec-opsz': openType.opsz ? 'auto' : 'none',
    '--spec-numeric': openType.tnum ? 'tabular-nums' : 'normal',

    ...(brandColors.enabled && activeLayout !== 'gallery'
      ? buildBrandSurfaceVars(brandColors)
      : {}),
  } as CSSProperties;

  const viewportClass =
    viewport === 'tablet'
      ? 'viewport-tablet'
      : viewport === 'mobile'
        ? 'viewport-mobile'
        : '';

  const effectiveViewportLabel =
    viewport === 'desktop' && stageWidthPx <= 480
      ? 'Mobile'
      : viewport === 'desktop' && stageWidthPx <= 820
        ? 'Tablet'
        : viewport.charAt(0).toUpperCase() + viewport.slice(1);

  const handleJumpToScale = () => {
    document
      .getElementById('specimen-waterfall')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showSpecimenExtras =
    activeLayout !== 'gallery' && activeLayout !== 'compare';

  return (
    <main className="ts-main">
      <div className="ts-main-inner">
        {!welcomeDismissed && (
          <WelcomeBanner
            onDismiss={onDismissWelcome}
            onOpenGuide={onOpenGuide}
          />
        )}

        {/* Consolidated Single Canvas Toolbar */}
        <div className="ts-canvas-toolbar" role="toolbar" aria-label="Canvas controls">
          <div className="ts-toolbar-left">
            <div
              className="ts-layout-tabs"
              role="tablist"
              aria-label="Preview mode"
            >
              {LAYOUT_TABS.map((tab) => {
                const isActive = activeLayout === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`tab-layout-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-layout-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => onChangeLayout(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              className="ts-viewport-segmented"
              role="group"
              aria-label="Simulate viewport width"
            >
              {VIEWPORTS.map(({ id, label, icon: Icon }) => {
                const active = viewport === id;
                return (
                  <button
                    key={id}
                    id={`btn-viewport-${id}`}
                    type="button"
                    className={`ts-viewport-btn${active ? ' is-active' : ''}`}
                    onClick={() => onChangeViewport(id)}
                    aria-pressed={active}
                    title={`Preview at ${label} width`}
                    aria-label={`${label} viewport`}
                  >
                    <Icon size={14} strokeWidth={1.7} />
                    <span className="ts-viewport-btn-label">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ts-toolbar-meta">
            <div className="ts-stage-font-chips">
              {customFontNames.has(heading.family) ? (
                <span className="ts-font-chip ts-font-chip-compact">
                  {heading.family} (Local)
                </span>
              ) : (
                <a
                  href={getGoogleFontPageUrl(heading.family)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ts-font-chip ts-font-chip-compact"
                  title={`Open ${heading.family} on Google Fonts`}
                >
                  <span>{heading.family}</span>
                  <ArrowUpRight size={11} strokeWidth={1.9} />
                </a>
              )}
              <span className="ts-font-plus" aria-hidden="true">
                +
              </span>
              {customFontNames.has(body.family) ? (
                <span className="ts-font-chip ts-font-chip-compact">
                  {body.family} (Local)
                </span>
              ) : (
                <a
                  href={getGoogleFontPageUrl(body.family)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ts-font-chip ts-font-chip-compact"
                  title={`Open ${body.family} on Google Fonts`}
                >
                  <span>{body.family}</span>
                  <ArrowUpRight size={11} strokeWidth={1.9} />
                </a>
              )}
            </div>

            <button
              id="stage-width-readout"
              type="button"
              className="ts-stage-pill-btn"
              onClick={onCycleViewport}
              title="Click to cycle Desktop, Tablet, and Mobile breakpoints"
              aria-label={`Stage width ${Math.round(stageWidthPx)}px ${effectiveViewportLabel}. Click to cycle breakpoint`}
            >
              {Math.round(stageWidthPx)}px · {effectiveViewportLabel}
            </button>
          </div>
        </div>

        <div className={`ts-stage-shell ${viewportClass}`}>
          <div
            ref={containerRef}
            className="ts-stage-container"
            style={specimenVars}
          >
            <div
              id="specimen-canvas"
              className={`ts-specimen-canvas${
                isFontLoading && activeLayout !== 'gallery' ? ' is-font-loading' : ''
              }`}
            >
              <div ref={layoutContentRef}>
                {activeLayout === 'hero' && (
                  <HeroPreview
                    copy={copy}
                    typography={typography}
                    stageWidthPx={stageWidthPx}
                    onJumpToScale={handleJumpToScale}
                    onOpenExport={onOpenExport}
                  />
                )}

                {activeLayout === 'article' && (
                  <ArticlePreview copy={copy} typography={typography} />
                )}

                {activeLayout === 'cards' && (
                  <UiCardPreview copy={copy} typography={typography} />
                )}

                {activeLayout === 'poster' && (
                  <PosterPreview
                    copy={copy}
                    typography={typography}
                    stageWidthPx={stageWidthPx}
                  />
                )}

                {activeLayout === 'dashboard' && (
                  <DashboardPreview typography={typography} />
                )}

                {activeLayout === 'compare' && (
                  <ComparePreview
                    activePresetId={activePresetId}
                    activeTypography={typography}
                    savedIds={savedIds}
                    copy={copy}
                    onAdoptPreset={onAdoptPreset}
                  />
                )}

                {activeLayout === 'gallery' && (
                  <PairingGallery
                    presets={filteredPresets}
                    filterSummary={filterSummary}
                    selectedStructure={selectedStructure}
                    onSelectStructure={onSelectStructure}
                    onResetFilters={onResetFilters}
                    activePresetId={activePresetId}
                    savedIds={savedIds}
                    onToggleSave={onToggleSave}
                    onApplyPreset={onApplyFromGallery}
                    onCopyPresetCss={onCopyPresetCss}
                  />
                )}
              </div>
            </div>

            {showSpecimenExtras && (
              <>
                <SpecimenWaterfall
                  typography={typography}
                  scaleId={scaleId}
                  stageWidthPx={stageWidthPx}
                />

                <ScrollRevealDemo
                  typography={typography}
                  activeLayout={activeLayout}
                />
              </>
            )}
          </div>
        </div>

        <footer className="ts-footer" role="contentinfo">
          <span>TypeSpecimen</span>
          <span className="ts-footer-sep" aria-hidden="true">
            ·
          </span>
          <span>
            Crafted by{' '}
            <a
              href="https://swrnym.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="ts-footer-author"
            >
              swrnymx7
            </a>
          </span>
        </footer>
      </div>
    </main>
  );
}
