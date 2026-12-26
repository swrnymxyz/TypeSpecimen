import { ArrowUpRight, Bookmark, Check, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CURATED_PRESETS,
  getFontFallbackStack,
  getGoogleFontPageUrl,
  PAIRING_CATEGORIES,
  PAIRING_STRUCTURES,
} from '../../data/presets';
import type {
  PairingCategoryId,
  PairingStructure,
  TypePreset,
} from '../../types/typography';
import { loadSpecimenFonts } from '../../utils/fontLoader';

interface PairingGalleryProps {
  activePresetId: string;
  savedIds: string[];
  onToggleSave: (presetId: string) => void;
  onApplyPreset: (presetId: string, openHero?: boolean) => void;
}

interface GalleryCardProps {
  preset: TypePreset;
  isActive: boolean;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onApply: (id: string, openHero?: boolean) => void;
}

function GalleryCard({
  preset,
  isActive,
  isSaved,
  onToggleSave,
  onApply,
}: GalleryCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  // Lazy-load Google Fonts for each card only as it enters the viewport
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
          <span className="ts-gallery-use">{preset.useCase.split(' · ')[0]}</span>
        </div>

        <button
          type="button"
          className={`ts-save-btn${isSaved ? ' is-saved' : ''}`}
          onClick={() => onToggleSave(preset.id)}
          aria-label={isSaved ? `Remove ${preset.name} from saved` : `Save ${preset.name}`}
          aria-pressed={isSaved}
          title={isSaved ? 'Saved' : 'Save pairing'}
        >
          <Bookmark
            size={14}
            strokeWidth={1.8}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <button
        type="button"
        className="ts-gallery-specimen-btn"
        onClick={() => onApply(preset.id, false)}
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

        <button
          type="button"
          className={`ts-gallery-apply-btn${isActive ? ' is-active' : ''}`}
          onClick={() => onApply(preset.id, true)}
        >
          {isActive ? (
            <>
              <Check size={13} strokeWidth={2.2} />
              <span>Active</span>
            </>
          ) : (
            <span>Open in Studio</span>
          )}
        </button>
      </div>
    </article>
  );
}

export function PairingGallery({
  activePresetId,
  savedIds,
  onToggleSave,
  onApplyPreset,
}: PairingGalleryProps) {
  const [category, setCategory] = useState<PairingCategoryId>('all');
  const [structure, setStructure] = useState<PairingStructure>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CURATED_PRESETS.filter((preset) => {
      if (category === 'saved' && !savedIds.includes(preset.id)) return false;
      if (category !== 'all' && category !== 'saved' && preset.category !== category) {
        return false;
      }
      if (structure !== 'all' && preset.structure !== structure) return false;
      if (!q) return true;

      const catLabel =
        PAIRING_CATEGORIES.find((c) => c.id === preset.category)?.label ?? '';
      return [
        preset.name,
        preset.subtitle,
        preset.useCase,
        preset.sampleTitle,
        preset.heading.family,
        preset.body.family,
        catLabel,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [category, structure, query, savedIds]);

  return (
    <section className="ts-preview-inner ts-gallery-wrap" aria-label="Visual font pairing gallery">
      <div className="ts-gallery-header">
        <div>
          <h1 className="ts-gallery-title">Font Pairing Gallery</h1>
          <p className="ts-gallery-subtitle">
            Compare {CURATED_PRESETS.length} curated Google Font pairings side by side — click any font to download or open in the live playground.
          </p>
        </div>

        <div className="ts-gallery-search">
          <Search size={14} strokeWidth={1.8} className="ts-search-icon" aria-hidden="true" />
          <input
            id="input-gallery-search"
            type="text"
            className="ts-search-input"
            placeholder="Filter gallery…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter pairing gallery"
          />
          {query && (
            <button
              type="button"
              className="ts-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear gallery filter"
            >
              <X size={12} strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      <div className="ts-gallery-filters">
        <div className="ts-gallery-filter-row" role="tablist" aria-label="Filter by design style">
          {PAIRING_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                id={`gallery-cat-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                className={`ts-cat-pill${active ? ' is-active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {cat.shortLabel}
                {cat.id === 'saved' && savedIds.length > 0 ? ` (${savedIds.length})` : ''}
              </button>
            );
          })}
        </div>

        <div className="ts-gallery-filter-row" role="tablist" aria-label="Filter by font classification">
          {PAIRING_STRUCTURES.map((item) => {
            const active = structure === item.id;
            return (
              <button
                key={item.id}
                id={`gallery-struct-${item.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                className={`ts-struct-pill${active ? ' is-active' : ''}`}
                onClick={() => setStructure(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div id="gallery-results-count" className="ts-gallery-count">
        Showing {filtered.length} {filtered.length === 1 ? 'pairing' : 'pairings'}
      </div>

      {filtered.length === 0 ? (
        <div className="ts-gallery-empty">
          <p>
            {category === 'saved'
              ? 'No saved pairings yet. Click the bookmark icon on any pairing to shortlist it.'
              : 'No pairings match your current filters.'}
          </p>
          <button
            type="button"
            className="ts-link-btn"
            onClick={() => {
              setCategory('all');
              setStructure('all');
              setQuery('');
            }}
          >
            Reset gallery filters
          </button>
        </div>
      ) : (
        <div className="ts-gallery-grid">
          {filtered.map((preset) => (
            <GalleryCard
              key={preset.id}
              preset={preset}
              isActive={preset.id === activePresetId}
              isSaved={savedIds.includes(preset.id)}
              onToggleSave={onToggleSave}
              onApply={onApplyPreset}
            />
          ))}
        </div>
      )}
    </section>
  );
}
