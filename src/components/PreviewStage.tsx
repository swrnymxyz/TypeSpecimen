import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';
import { getFontFallbackStack } from '../data/presets';
import type {
  PreviewLayout,
  SpecimenCopy,
  TypographyState,
  ViewportMode,
} from '../types/typography';
import { formatClampCss, scaleClamp } from '../utils/codeExport';
import { ArticlePreview } from './previews/ArticlePreview';
import { HeroPreview } from './previews/HeroPreview';
import { UiCardPreview } from './previews/UiCardPreview';
import { ScrollRevealDemo } from './ScrollRevealDemo';
import { SpecimenWaterfall } from './SpecimenWaterfall';

gsap.registerPlugin(ScrollTrigger);

interface PreviewStageProps {
  typography: TypographyState;
  copy: SpecimenCopy;
  activeLayout: PreviewLayout;
  onChangeLayout: (layout: PreviewLayout) => void;
  viewport: ViewportMode;
  stageWidthPx: number;
  onStageWidthChange: (width: number) => void;
  isFontLoading: boolean;
  onOpenExport: () => void;
}

const LAYOUT_TABS: { id: PreviewLayout; num: string; label: string }[] = [
  { id: 'hero', num: '01', label: 'Hero Section' },
  { id: 'article', num: '02', label: 'Article Header' },
  { id: 'cards', num: '03', label: 'UI Card' },
];

export function PreviewStage({
  typography,
  copy,
  activeLayout,
  onChangeLayout,
  viewport,
  stageWidthPx,
  onStageWidthChange,
  isFontLoading,
  onOpenExport,
}: PreviewStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const layoutContentRef = useRef<HTMLDivElement | null>(null);

  // Measure live stage width for accurate fluid clamp() pixel readouts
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

  // Smooth GSAP layout crossfade/settle transition managed inside gsap.context()
  useEffect(() => {
    const contentEl = layoutContentRef.current;
    if (!contentEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentEl,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.34,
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

  // Use cqi (container inline size) inside the simulated stage so Desktop/Tablet/Mobile toggles
  // genuinely scale fluid clamp() sizes proportionally to the simulated stage width!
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

  const handleJumpToScale = () => {
    document
      .getElementById('specimen-waterfall')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="ts-main">
      <div className={`ts-stage-shell ${viewportClass}`}>
        <div className="ts-stage-bar">
          <div
            className="ts-layout-tabs"
            role="tablist"
            aria-label="Preview layout context"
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
                  <span className="ts-layout-tab-num">{tab.num}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ts-stage-meta">
            <span>
              {heading.family} / {body.family}
            </span>
            <span className="ts-stage-dot" aria-hidden="true" />
            <span id="stage-width-readout">
              {Math.round(stageWidthPx)}px ·{' '}
              {viewport === 'desktop' && stageWidthPx <= 480
                ? 'mobile'
                : viewport === 'desktop' && stageWidthPx <= 820
                  ? 'tablet'
                  : viewport}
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
            className={`ts-specimen-canvas${isFontLoading ? ' is-font-loading' : ''}`}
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
            </div>
          </div>

          <SpecimenWaterfall
            typography={typography}
            stageWidthPx={stageWidthPx}
          />

          <ScrollRevealDemo
            typography={typography}
            activeLayout={activeLayout}
          />
        </div>
      </div>
    </main>
  );
}
