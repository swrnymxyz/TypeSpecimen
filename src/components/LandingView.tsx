import gsap from 'gsap';
import {
  ArrowRight,
  Code2,
  Layers,
  Moon,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CURATED_PRESETS, getFontFallbackStack } from '../data/presets';
import type { ThemeMode } from '../types/typography';
import { formatClampCss } from '../utils/codeExport';
import { loadSpecimenFonts } from '../utils/fontLoader';

interface LandingViewProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onExploreGallery: () => void;
  onCustomizePreset: (presetId: string) => void;
}

interface FeaturedMood {
  id: string;
  label: string;
  presetId: string;
  headline: string;
  excerpt: string;
}

const FEATURED_MOODS: FeaturedMood[] = [
  {
    id: 'mood-ui',
    label: 'Product UI',
    presetId: 'product-clean',
    headline: 'Interfaces built on quiet precision.',
    excerpt:
      'Tight geometric display tracking paired with calm, high-legibility body text for apps and design systems.',
  },
  {
    id: 'mood-editorial',
    label: 'Editorial',
    presetId: 'editorial-contrast',
    headline: 'Stories set with timeless restraint.',
    excerpt:
      'High-contrast condensed serifs balanced by clean geometric copy for portfolios, magazines, and essays.',
  },
  {
    id: 'mood-swiss',
    label: 'Swiss Grid',
    presetId: 'swiss-grotesk',
    headline: 'Proportion guides the eye first.',
    excerpt:
      'Architectural grotesque headlines anchored by neutral studio sans for crisp grid-driven layouts.',
  },
  {
    id: 'mood-tech',
    label: 'Developer',
    presetId: 'developer-studio',
    headline: 'Built for speed, clarity, and craft.',
    excerpt:
      'Expressive contemporary display geometry paired with technical monospace for documentation and tools.',
  },
  {
    id: 'mood-poster',
    label: 'Poster',
    presetId: 'poster-impact',
    headline: 'UNMISTAKABLE GRAPHIC PRESENCE.',
    excerpt:
      'Condensed all-caps impact tuned for bold campaigns, event posters, and expressive brand visuals.',
  },
];

export function LandingView({
  theme,
  onToggleTheme,
  onExploreGallery,
  onCustomizePreset,
}: LandingViewProps) {
  const [selectedMoodIdx, setSelectedMoodIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const specimenRef = useRef<HTMLDivElement | null>(null);

  const activeMood = FEATURED_MOODS[selectedMoodIdx];
  const activePreset =
    CURATED_PRESETS.find((p) => p.id === activeMood.presetId) ??
    CURATED_PRESETS[0];

  // Preload fonts for the 5 interactive landing moods
  useEffect(() => {
    const families = FEATURED_MOODS.flatMap((m) => {
      const p = CURATED_PRESETS.find((item) => item.id === m.presetId);
      return p ? [p.heading.family, p.body.family] : [];
    });
    loadSpecimenFonts(families);
  }, []);

  // Crisp initial entrance animation inside gsap.context()
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ts-lp-reveal',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Smooth optical transition whenever user switches mood on the live specimen card
  useEffect(() => {
    const node = specimenRef.current;
    if (!node) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        node,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, specimenRef);

    return () => ctx.revert();
  }, [selectedMoodIdx]);

  return (
    <div ref={rootRef} id="landing-view" className="ts-lp">
      {/* Minimal Apple Top Navigation */}
      <header className="ts-lp-nav" role="banner">
        <div className="ts-brand">
          <span className="ts-brand-badge" aria-hidden="true">
            Aa
          </span>
          <span className="ts-brand-wordmark">TypeSpecimen</span>
        </div>

        <div className="ts-lp-nav-actions">
          <button
            id="btn-landing-theme"
            type="button"
            className="ts-theme-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
          >
            {theme === 'light' ? (
              <Moon size={14} strokeWidth={1.7} />
            ) : (
              <Sun size={14} strokeWidth={1.7} />
            )}
            <span className="ts-theme-label">
              {theme === 'light' ? 'Dark' : 'Light'}
            </span>
          </button>

          <button
            id="btn-landing-nav-enter"
            type="button"
            className="ts-lp-nav-btn"
            onClick={onExploreGallery}
          >
            Open Studio
          </button>
        </div>
      </header>

      <main className="ts-lp-main">
        {/* Focused Editorial / Apple Hero */}
        <section className="ts-lp-hero" aria-labelledby="landing-headline">
          <div className="ts-lp-eyebrow ts-lp-reveal">
            Interactive Typography Studio
          </div>

          <h1 id="landing-headline" className="ts-lp-headline ts-lp-reveal">
            Typography, tested in real life.
          </h1>

          <p className="ts-lp-subhead ts-lp-reveal">
            Compare 44 curated Google Font pairings across real interface
            layouts, tune responsive CSS clamp() scales, and export clean tokens
            — built for graphic designers, UI/UX teams, and developers.
          </p>

          <div className="ts-lp-ctas ts-lp-reveal">
            <button
              id="btn-landing-explore"
              type="button"
              className="ts-lp-cta-primary"
              onClick={onExploreGallery}
            >
              <span>Explore 44 Pairings</span>
            </button>

            <button
              id="btn-landing-customize"
              type="button"
              className="ts-lp-cta-secondary"
              onClick={() => onCustomizePreset(activePreset.id)}
            >
              <span>Customize in Studio</span>
              <ArrowRight size={15} strokeWidth={1.85} />
            </button>
          </div>
        </section>

        {/* Original Signature Piece: Live Interactive Specimen Card */}
        <section
          className="ts-lp-specimen-shell ts-lp-reveal"
          aria-label="Live interactive typography preview"
        >
          <div className="ts-lp-specimen-bar">
            <div
              className="ts-lp-mood-tabs"
              role="tablist"
              aria-label="Try a typography style"
            >
              {FEATURED_MOODS.map((mood, idx) => {
                const isActive = idx === selectedMoodIdx;
                return (
                  <button
                    key={mood.id}
                    id={mood.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-lp-mood-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setSelectedMoodIdx(idx)}
                  >
                    {mood.label}
                  </button>
                );
              })}
            </div>

            <span className="ts-lp-specimen-pair">
              {activePreset.heading.family} + {activePreset.body.family}
            </span>
          </div>

          <div ref={specimenRef} className="ts-lp-specimen-body">
            <div className="ts-lp-specimen-left">
              <div
                id="landing-specimen-headline"
                className="ts-lp-specimen-headline"
                style={{
                  fontFamily: getFontFallbackStack(activePreset.heading.family),
                  fontWeight: activePreset.heading.weight,
                  fontStyle: activePreset.heading.italic ? 'italic' : 'normal',
                  lineHeight: Math.max(1.04, activePreset.heading.lineHeight),
                  letterSpacing: `${activePreset.heading.letterSpacing}em`,
                  textTransform: activePreset.heading.textTransform,
                }}
              >
                {activeMood.headline}
              </div>

              <p
                className="ts-lp-specimen-excerpt"
                style={{
                  fontFamily: getFontFallbackStack(activePreset.body.family),
                  fontWeight: activePreset.body.weight,
                  lineHeight: activePreset.body.lineHeight,
                  letterSpacing: `${activePreset.body.letterSpacing}em`,
                }}
              >
                {activeMood.excerpt}
              </p>
            </div>

            <div className="ts-lp-specimen-metrics">
              <div className="ts-lp-metric">
                <span className="ts-lp-metric-label">Heading</span>
                <span className="ts-lp-metric-value">
                  {activePreset.heading.family} · {activePreset.heading.weight}
                </span>
              </div>
              <div className="ts-lp-metric">
                <span className="ts-lp-metric-label">Body</span>
                <span className="ts-lp-metric-value">
                  {activePreset.body.family} · {activePreset.body.weight}
                </span>
              </div>
              <div className="ts-lp-metric">
                <span className="ts-lp-metric-label">Fluid Scale</span>
                <span className="ts-lp-metric-mono">
                  {formatClampCss(activePreset.heading.clamp, 'vw')}
                </span>
              </div>
              <button
                id="btn-landing-open-active"
                type="button"
                className="ts-lp-specimen-open"
                onClick={() => onCustomizePreset(activePreset.id)}
              >
                <span>Open this pairing</span>
                <ArrowRight size={13} strokeWidth={1.9} />
              </button>
            </div>
          </div>
        </section>

        {/* Calm 3-Pillar Feature Strip */}
        <section className="ts-lp-pillars ts-lp-reveal" aria-label="Core capabilities">
          <div className="ts-lp-pillar">
            <div className="ts-lp-pillar-icon" aria-hidden="true">
              <Layers size={16} strokeWidth={1.7} />
            </div>
            <h2 className="ts-lp-pillar-title">44 Curated Pairings</h2>
            <p className="ts-lp-pillar-text">
              Organized by real design styles — UI &amp; Product, Editorial,
              Swiss, Tech, Poster, Brand, and Publishing — with bookmarking and
              instant search.
            </p>
          </div>

          <div className="ts-lp-pillar">
            <div className="ts-lp-pillar-icon" aria-hidden="true">
              <SlidersHorizontal size={16} strokeWidth={1.7} />
            </div>
            <h2 className="ts-lp-pillar-title">Live Fluid Scales</h2>
            <p className="ts-lp-pillar-text">
              Tune weights, tracking, line height, and CSS clamp() formulas
              while simulating Desktop, Tablet, and Mobile layouts in real time.
            </p>
          </div>

          <div className="ts-lp-pillar">
            <div className="ts-lp-pillar-icon" aria-hidden="true">
              <Code2 size={16} strokeWidth={1.7} />
            </div>
            <h2 className="ts-lp-pillar-title">Ready to Ship</h2>
            <p className="ts-lp-pillar-text">
              Download free Google Fonts straight to Figma or Illustrator, or
              export clean CSS Variables and Tailwind config in one click.
            </p>
          </div>
        </section>
      </main>

      <footer className="ts-lp-footer" role="contentinfo">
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
  );
}
