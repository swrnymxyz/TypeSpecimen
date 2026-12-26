import { ArrowUpRight, Bookmark, Check, Copy } from 'lucide-react';
import { useEffect, useRef } from 'react';
import {
  getFontFallbackStack,
  getGoogleFontPageUrl,
  PAIRING_CATEGORIES,
  PAIRING_STRUCTURES,
} from '../../data/presets';
import type { PairingStructure, TypePreset } from '../../types/typography';
import { loadSpecimenFonts } from '../../utils/fontLoader';

interface PairingGalleryProps {
  presets: TypePreset[];
  filterSummary: string;
  selectedStructure: PairingStructure;
  onSelectStructure: (structure: PairingStructure) => void;
  onResetFilters: () => void;
  activePresetId: string;
  savedIds: string[];
  onToggleSave: (presetId: string) => void;
  onApplyPreset: (presetId: string) => void;
  onCopyPresetCss: (preset: TypePreset) => void;
}

interface GalleryCardProps {
  preset: TypePreset;
  isActive: boolean;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onApply: (id: string) => void;
  onCopyCss: (preset: TypePreset) => void;
}

function GalleryCard({
  preset,
  isActive,
  isSaved,
  onToggleSave,
  onApply,
  onCopyCss,
}: GalleryCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      loadSpecimenFonts([preset.heading.family, preset.body.family]);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadSpecimenFonts([preset.heading.family, preset.body.family]);
          observer.disconnect();
        }
      },
      { rootMargin: '220px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [preset.heading.family, preset.body.family]);

  const categoryLabel =
    PAIRING_CATEGORIES.find((c) => c.id === preset.category)?.shortLabel ??
    preset.category;

  return (
    <article
      ref={cardRef}
      id={`gallery-card-${preset.id}`}
      className={`ts-gallery-card${isActive ? ' is-active' : ''}`}
    >
      <div className="ts-gallery-card-top">
        <div className="ts-gallery-badges">
          <span className="ts-gallery-cat">{categoryLabel}</span>
          <span
            className="ts-gallery-weight-badge"
            title={`Heading weight ${preset.heading.weight}, Body weight ${preset.body.weight}`}
          >
            {preset.heading.weight} / {preset.body.weight}
          </span>
        </div>

        <button
          type="button"
          className={`ts-save-btn${isSaved ? ' is-saved' : ''}`}
          onClick={() => onToggleSave(preset.id)}
          aria-label={
            isSaved
              ? `Remove ${preset.name} from saved pairings`
              : `Bookmark ${preset.name} pairing`
          }
          aria-pressed={isSaved}
          title={isSaved ? 'Remove bookmark' : 'Bookmark pairing'}
        >
          <Bookmark
            size={14}
            strokeWidth={1.85}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <button
        type="button"
        className="ts-gallery-specimen-btn"
        onClick={() => onApply(preset.id)}
        aria-label={`Load ${preset.name} (${preset.subtitle}) in Hero preview`}
      >
        <h2
          className="ts-gallery-headline"
          style={{
            fontFamily: getFontFallbackStack(preset.heading.family),
            fontWeight: preset.heading.weight,
            fontStyle: preset.heading.italic ? 'italic' : 'normal',
            lineHeight: Math.max(1.06, preset.heading.lineHeight),
            letterSpacing: `${preset.heading.letterSpacing}em`,
            textTransform: preset.heading.textTransform,
          }}
        >
          {preset.sampleTitle}
        </h2>

        <p
          className="ts-gallery-body"
          style={{
            fontFamily: getFontFallbackStack(preset.body.family),
            fontWeight: preset.body.weight,
            lineHeight: preset.body.lineHeight,
            letterSpacing: `${preset.body.letterSpacing}em`,
          }}
        >
          {preset.sampleBody}
        </p>

        <div
          className="ts-gallery-pangram"
          style={{
            fontFamily: getFontFallbackStack(preset.body.family),
          }}
        >
          Sphinx of black quartz, judge my vow · 0123456789
        </div>
      </button>

      <div className="ts-gallery-card-footer">
        <div className="ts-gallery-font-links">
          <a
            href={getGoogleFontPageUrl(preset.heading.family)}
            target="_blank"
            rel="noopener noreferrer"
            className="ts-font-chip"
            title={`Download ${preset.heading.family} on Google Fonts`}
          >
            <span>{preset.heading.family}</span>
            <ArrowUpRight size={11} strokeWidth={1.9} />
          </a>
          <span className="ts-font-plus" aria-hidden="true">
            +
          </span>
          <a
            href={getGoogleFontPageUrl(preset.body.family)}
            target="_blank"
            rel="noopener noreferrer"
            className="ts-font-chip"
            title={`Download ${preset.body.family} on Google Fonts`}
          >
            <span>{preset.body.family}</span>
            <ArrowUpRight size={11} strokeWidth={1.9} />
          </a>
        </div>

        <div className="ts-gallery-card-actions">
          <button
            type="button"
            className="ts-gallery-copy-btn"
            onClick={() => onCopyCss(preset)}
            aria-label={`Copy CSS tokens for ${preset.name}`}
            title={`Copy CSS for ${preset.name}`}
          >
            <Copy size={12} strokeWidth={1.85} />
            <span>Copy CSS</span>
          </button>

          <button
            type="button"
            className={`ts-gallery-apply-btn${isActive ? ' is-active' : ''}`}
            onClick={() => onApply(preset.id)}
          >
            {isActive ? (
              <>
                <Check size={13} strokeWidth={2.2} />
                <span>Load in Hero</span>
              </>
            ) : (
              <span>Load in Hero</span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function PairingGallery({
  presets,
  filterSummary,
  selectedStructure,
  onSelectStructure,
  onResetFilters,
  activePresetId,
  savedIds,
  onToggleSave,
  onApplyPreset,
  onCopyPresetCss,
}: PairingGalleryProps) {
  return (
    <section
      className="ts-gallery-wrap"
      aria-label="Visual font pairing gallery"
    >
      <div className="ts-gallery-header">
        <div className="ts-gallery-title-group">
          <h1 className="ts-gallery-title">Font Pairing Gallery</h1>
          <span id="gallery-results-count" className="ts-gallery-live-count">
            {filterSummary}
          </span>
        </div>

        {/* Compact Secondary Anatomy Segmented Control (zero duplicate category pills) */}
        <div
          className="ts-anatomy-bar"
          role="tablist"
          aria-label="Filter by pairing anatomy"
        >
          {PAIRING_STRUCTURES.map((item) => {
            const active = selectedStructure === item.id;
            return (
              <button
                key={item.id}
                id={`gallery-struct-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                className={`ts-anatomy-btn${active ? ' is-active' : ''}`}
                onClick={() => onSelectStructure(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {presets.length === 0 ? (
        <div className="ts-gallery-empty">
          <p>No pairings match your active filters.</p>
          <button
            type="button"
            className="ts-link-btn"
            onClick={onResetFilters}
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="ts-gallery-grid">
          {presets.map((preset) => (
            <GalleryCard
              key={preset.id}
              preset={preset}
              isActive={preset.id === activePresetId}
              isSaved={savedIds.includes(preset.id)}
              onToggleSave={onToggleSave}
              onApply={onApplyPreset}
              onCopyCss={onCopyPresetCss}
            />
          ))}
        </div>
      )}
    </section>
  );
}
