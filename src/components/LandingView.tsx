import gsap from 'gsap';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { getFontFallbackStack } from '../data/presets';
import type { ThemeMode } from '../types/typography';
import { loadSpecimenFonts } from '../utils/fontLoader';

interface LandingViewProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onExploreGallery: () => void;
  onOpenPlayground: () => void;
  onSelectTilePreset: (presetId: string) => void;
}

interface FloatingTile {
  id: string;
  family: string;
  presetId: string;
  glyph: string;
  weight: number;
  italic?: boolean;
  bg: string;
  fg: string;
  slotClass: string;
  rotate: number;
  floatY: number;
  duration: number;
}

const FLOATING_TILES: FloatingTile[] = [
  {
    id: 'tile-dm-sans',
    family: 'DM Sans',
    presetId: 'calm-saas',
    glyph: 'Aa',
    weight: 500,
    bg: '#161618',
    fg: '#F5F5F7',
    slotClass: 'slot-top-left',
    rotate: -3,
    floatY: -7,
    duration: 3.8,
  },
  {
    id: 'tile-jakarta',
    family: 'Plus Jakarta Sans',
    presetId: 'product-clean',
    glyph: 'Aa',
    weight: 600,
    bg: '#102A5C',
    fg: '#A8CCFF',
    slotClass: 'slot-top-mid-left',
    rotate: 11,
    floatY: 8,
    duration: 4.3,
  },
  {
    id: 'tile-fraunces',
    family: 'Fraunces',
    presetId: 'warm-editorial',
    glyph: 'Aa',
    weight: 600,
    bg: '#FF6B1A',
    fg: '#141414',
    slotClass: 'slot-top-center',
    rotate: 5,
    floatY: -6,
    duration: 3.6,
  },
  {
    id: 'tile-syne',
    family: 'Syne',
    presetId: 'bold-display',
    glyph: 'Aa',
    weight: 700,
    bg: '#2563EB',
    fg: '#FFFFFF',
    slotClass: 'slot-top-mid-right',
    rotate: -4,
    floatY: 7,
    duration: 4.1,
  },
  {
    id: 'tile-instrument',
    family: 'Instrument Serif',
    presetId: 'editorial-contrast',
    glyph: 'Aa',
    weight: 400,
    italic: true,
    bg: '#F29BB2',
    fg: '#4A1222',
    slotClass: 'slot-top-right',
    rotate: 9,
    floatY: -8,
    duration: 4.5,
  },
  {
    id: 'tile-space',
    family: 'Space Grotesk',
    presetId: 'swiss-grotesk',
    glyph: 'Ag',
    weight: 600,
    bg: '#008E8F',
    fg: '#FFFFFF',
    slotClass: 'slot-mid-left',
    rotate: -2,
    floatY: 7,
    duration: 4.0,
  },
  {
    id: 'tile-playfair',
    family: 'Playfair Display',
    presetId: 'modern-magazine',
    glyph: 'Aa',
    weight: 500,
    bg: '#114B2F',
    fg: '#F2F5F3',
    slotClass: 'slot-mid-right',
    rotate: 2,
    floatY: -7,
    duration: 3.9,
  },
  {
    id: 'tile-gloock',
    family: 'Gloock',
    presetId: 'gloock-inter',
    glyph: 'Aa',
    weight: 400,
    bg: '#EAD8BE',
    fg: '#1E1914',
    slotClass: 'slot-bottom-left',
    rotate: -8,
    floatY: -6,
    duration: 4.4,
  },
  {
    id: 'tile-anton',
    family: 'Anton',
    presetId: 'poster-impact',
    glyph: 'AA',
    weight: 400,
    bg: '#D91E2A',
    fg: '#FFFFFF',
    slotClass: 'slot-bottom-mid-left',
    rotate: 4,
    floatY: 6,
    duration: 3.7,
  },
  {
    id: 'tile-jetbrains',
    family: 'JetBrains Mono',
    presetId: 'developer-studio',
    glyph: 'Aa',
    weight: 500,
    bg: '#1E3A8A',
    fg: '#FDE047',
    slotClass: 'slot-bottom-mid-right',
    rotate: -6,
    floatY: -7,
    duration: 4.2,
  },
  {
    id: 'tile-unbounded',
    family: 'Unbounded',
    presetId: 'unbounded-albert',
    glyph: 'AA',
    weight: 600,
    bg: '#C81E78',
    fg: '#FFFFFF',
    slotClass: 'slot-bottom-right',
    rotate: 3,
    floatY: 7,
    duration: 4.1,
  },
];

export function LandingView({
  theme,
  onToggleTheme,
  onExploreGallery,
  onOpenPlayground,
  onSelectTilePreset,
}: LandingViewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Load the specimen fonts displayed on the floating landing tiles
  useEffect(() => {
    loadSpecimenFonts(FLOATING_TILES.map((t) => t.family));
  }, []);

  // GSAP entrance & gentle floating drift inside gsap.context()
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ts-landing-hero-anim',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.ts-float-tile',
        { opacity: 0, scale: 0.88 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.04,
          ease: 'back.out(1.25)',
        }
      );

      FLOATING_TILES.forEach((tile, idx) => {
        gsap.to(`#${tile.id}`, {
          y: tile.floatY,
          duration: tile.duration,
          delay: idx * 0.12,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} id="landing-view" className="ts-landing">
      {/* Minimal Floating Top Navigation */}
      <header className="ts-landing-nav" role="banner">
        <div className="ts-brand">
          <span className="ts-brand-badge" aria-hidden="true">
            Aa
          </span>
          <span className="ts-brand-wordmark">TypeSpecimen</span>
        </div>

        <div className="ts-landing-nav-actions">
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
            className="ts-landing-nav-cta"
            onClick={onExploreGallery}
          >
            Open Studio
          </button>
        </div>
      </header>

      {/* Full-Viewport Orbiting Specimen Hero */}
      <main className="ts-landing-stage">
        <div className="ts-float-field" aria-label="Interactive font specimen tiles">
          {FLOATING_TILES.map((tile) => (
            <button
              key={tile.id}
              id={tile.id}
              type="button"
              className={`ts-float-tile ${tile.slotClass}`}
              style={{
                backgroundColor: tile.bg,
                color: tile.fg,
                ['--tile-rotate' as string]: `${tile.rotate}deg`,
              }}
              onClick={() => onSelectTilePreset(tile.presetId)}
              title={`Preview ${tile.family} pairing in Studio`}
              aria-label={`Preview ${tile.family} pairing in Studio`}
            >
              <span
                className="ts-float-tile-glyph"
                style={{
                  fontFamily: getFontFallbackStack(tile.family),
                  fontWeight: tile.weight,
                  fontStyle: tile.italic ? 'italic' : 'normal',
                }}
              >
                {tile.glyph}
              </span>
              <span className="ts-float-tile-name">{tile.family}</span>
            </button>
          ))}
        </div>

        <div className="ts-landing-center">
          <h1 className="ts-landing-headline ts-landing-hero-anim">
            Where designers discover, test, and ship font pairings
          </h1>

          <p className="ts-landing-subhead ts-landing-hero-anim">
            44 curated pairings across 59 Google Fonts. Preview on real layouts,
            tune fluid clamp() scales, and export clean CSS or Tailwind — free,
            no sign-up.
          </p>

          <div className="ts-landing-ctas ts-landing-hero-anim">
            <button
              id="btn-landing-explore"
              type="button"
              className="ts-landing-cta-primary"
              onClick={onExploreGallery}
            >
              <span>Explore 44 Pairings</span>
            </button>

            <button
              id="btn-landing-playground"
              type="button"
              className="ts-landing-cta-secondary"
              onClick={onOpenPlayground}
            >
              <span>Live Playground</span>
              <ArrowRight size={15} strokeWidth={1.85} />
            </button>
          </div>

          <div className="ts-landing-hint ts-landing-hero-anim">
            Click any floating tile to jump straight into its pairing
          </div>
        </div>

        {/* Compact Mobile Specimen Tile Strip (shown below hero on narrow screens) */}
        <div className="ts-landing-mobile-tiles" aria-label="Featured specimen tiles">
          {FLOATING_TILES.slice(0, 6).map((tile) => (
            <button
              key={`${tile.id}-mobile`}
              type="button"
              className="ts-mobile-tile"
              style={{
                backgroundColor: tile.bg,
                color: tile.fg,
              }}
              onClick={() => onSelectTilePreset(tile.presetId)}
              aria-label={`Preview ${tile.family} pairing`}
            >
              <span
                className="ts-mobile-tile-glyph"
                style={{
                  fontFamily: getFontFallbackStack(tile.family),
                  fontWeight: tile.weight,
                  fontStyle: tile.italic ? 'italic' : 'normal',
                }}
              >
                {tile.glyph}
              </span>
              <span className="ts-mobile-tile-name">{tile.family}</span>
            </button>
          ))}
        </div>
      </main>

      <footer className="ts-landing-footer" role="contentinfo">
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
