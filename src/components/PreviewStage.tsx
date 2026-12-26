import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';
import { getFontFallbackStack, getGoogleFontPageUrl } from '../data/presets';
import type {
  PreviewLayout,
  SpecimenCopy,
  TypographyState,
  ViewportMode,
} from '../types/typography';
import { formatClampCss, scaleClamp } from '../utils/codeExport';
import { ArticlePreview } from './previews/ArticlePreview';
import { HeroPreview } from './previews/HeroPreview';
import { PairingGallery } from './previews/PairingGallery';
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
  savedIds: string[];
  onToggleSave: (presetId: string) => void;
  onApplyFromGallery: (presetId: string, openHero?: boolean) => void;
  viewport: ViewportMode;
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
  { id: 'cards', label: 'UI Cards' },
];

export function PreviewStage({
  typography,
  copy,
  activeLayout,
  onChangeLayout,
  activePresetId,
  savedIds,
  onToggleSave,
  onApplyFromGallery,
  viewport,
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
          duration: 0.32,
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

  const specimenVars = {
    '--spec-heading-font': getFontFallbackStack(heading.family),
    '--spec-heading-weight': String(heading.weight),
    '--spec-heading-style': heading.italic ? 'italic' : 'normal',
    '--spec-heading-lh': String(heading.lineHeight),
    '--spec-heading-ls': `${heading.letterSpacing}em`,
    '--spec-heading-transform': heading.textTransform,
    '--spec-display-size': formatClampCss(heading.clamp, 'cqi'),
    '--spec-h1-size': formatClampCss(scaleClamp(heading.clamp, 0.82), 'cqi'),
    '--spec-h2-size': formatClampCss(scaleClamp(heading.clamp, 0.62), 'cqi'),
    '--spec-h3-size': formatClampCss(scaleClamp(heading.clamp, 0.45), 'cqi'),

    '--spec-body-font': getFontFallbackStack(body.family),
    '--spec-body-weight': String(body.weight),
    '--spec-body-style': body.italic ? 'italic' : 'normal',
    '--spec-body-lh': String(body.lineHeight),
    '--spec-body-ls': `${body.letterSpacing}em`,
    '--spec-body-transform': body.textTransform,
    '--spec-body-size': formatClampCss(body.clamp, 'cqi'),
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

  return (
    <main className="ts-main">
      <div className={`ts-stage-shell ${viewportClass}`}>
        {!welcomeDismissed && (
          <WelcomeBanner
            activeLayout={activeLayout}
            onDismiss={onDismissWelcome}
            onPrimaryAction={() =>
              onChangeLayout(activeLayout === 'gallery' ? 'hero' : 'gallery')
            }
            onOpenGuide={onOpenGuide}
          />
        )}

        <div className="ts-stage-bar">
          <div
            className="ts-layout-tabs"
            role="tablist"
            aria-label="Preview layout"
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

          <div className="ts-stage-meta">
            <div className="ts-stage-font-links">
              <a
                href={getGoogleFontPageUrl(heading.family)}
                target="_blank"
                rel="noopener noreferrer"
                className="ts-stage-font-link"
                title={`Get ${heading.family} on Google Fonts`}
              >
                <span>{heading.family}</span>
                <ArrowUpRight size={11} strokeWidth={1.8} />
              </a>
              <span aria-hidden="true">+</span>
              <a
                href={getGoogleFontPageUrl(body.family)}
                target="_blank"
                rel="noopener noreferrer"
                className="ts-stage-font-link"
                title={`Get ${body.family} on Google Fonts`}
              >
                <span>{body.family}</span>
                <ArrowUpRight size={11} strokeWidth={1.8} />
              </a>
            </div>
            <span id="stage-width-readout" className="ts-stage-pill">
              {Math.round(stageWidthPx)}px · {effectiveViewportLabel}
            </span>
          </div>
        </div>

        <div
          ref={containerRef}
          className="ts-stage-container"
          style={specimenVars}
        >
          <div
            id="specimen-canvas"
            className={`ts-specimen-canvas${isFontLoading && activeLayout !== 'gallery' ? ' is-font-loading' : ''}`}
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

              {activeLayout === 'gallery' && (
                <PairingGallery
                  activePresetId={activePresetId}
                  savedIds={savedIds}
                  onToggleSave={onToggleSave}
                  onApplyPreset={onApplyFromGallery}
                />
              )}
            </div>
          </div>

          {activeLayout !== 'gallery' && (
            <>
              <SpecimenWaterfall
                typography={typography}
                stageWidthPx={stageWidthPx}
              />

              <ScrollRevealDemo
                typography={typography}
                activeLayout={activeLayout}
              />
            </>
          )}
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
