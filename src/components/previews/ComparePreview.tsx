import { ArrowLeftRight, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CURATED_PRESETS, getFontFallbackStack } from '../../data/presets';
import type { SpecimenCopy, TypographyState } from '../../types/typography';
import { loadSpecimenFonts } from '../../utils/fontLoader';

interface ComparePreviewProps {
  activePresetId: string;
  activeTypography: TypographyState;
  savedIds: string[];
  copy: SpecimenCopy;
  onAdoptPreset: (presetId: string) => void;
}

type CompareContext = 'hero' | 'article' | 'card';

export function ComparePreview({
  activePresetId,
  activeTypography,
  savedIds,
  copy,
  onAdoptPreset,
}: ComparePreviewProps) {
  const [compareBId, setCompareBId] = useState<string>(() => {
    const firstAlt =
      CURATED_PRESETS.find((p) => p.id !== activePresetId) ??
      CURATED_PRESETS[1] ??
      CURATED_PRESETS[0];
    return firstAlt.id;
  });
  const [context, setContext] = useState<CompareContext>('hero');

  const presetB =
    CURATED_PRESETS.find((p) => p.id === compareBId) ?? CURATED_PRESETS[1];

  useEffect(() => {
    loadSpecimenFonts([presetB.heading.family, presetB.body.family]);
  }, [presetB.heading.family, presetB.body.family]);

  const savedPresets = CURATED_PRESETS.filter((p) => savedIds.includes(p.id));

  const renderSpecimenPane = (
    label: string,
    title: string,
    typo: TypographyState,
    actionButton: React.ReactNode
  ) => {
    const headingStyle = {
      fontFamily: getFontFallbackStack(typo.heading.family),
      fontWeight: typo.heading.weight,
      fontStyle: typo.heading.italic ? 'italic' : 'normal',
      lineHeight: Math.max(1.04, typo.heading.lineHeight),
      letterSpacing: `${typo.heading.letterSpacing}em`,
      textTransform: typo.heading.textTransform,
    } as const;

    const bodyStyle = {
      fontFamily: getFontFallbackStack(typo.body.family),
      fontWeight: typo.body.weight,
      fontStyle: typo.body.italic ? 'italic' : 'normal',
      lineHeight: typo.body.lineHeight,
      letterSpacing: `${typo.body.letterSpacing}em`,
      textTransform: typo.body.textTransform,
    } as const;

    return (
      <div className="ts-compare-pane">
        <div className="ts-compare-pane-head">
          <div>
            <span className="ts-compare-badge">{label}</span>
            <div className="ts-compare-pair-name">{title}</div>
          </div>
          {actionButton}
        </div>

        <div className="ts-compare-pane-body">
          {context === 'hero' && (
            <div className="ts-compare-hero">
              <div className="ts-compare-eyebrow" style={bodyStyle}>
                {copy.kicker}
              </div>
              <h2 className="ts-compare-h1" style={headingStyle}>
                {copy.headlineStart}{' '}
                {copy.headlineAccent && <em>{copy.headlineAccent}</em>}{' '}
                {copy.headlineEnd}
              </h2>
              <p className="ts-compare-sub" style={bodyStyle}>
                {copy.subhead}
              </p>
              <div className="ts-compare-mini-ctas">
                <span className="ts-compare-btn-fill" style={bodyStyle}>
                  Get Started
                </span>
                <span className="ts-compare-btn-ghost" style={bodyStyle}>
                  Learn more ›
                </span>
              </div>
            </div>
          )}

          {context === 'article' && (
            <div className="ts-compare-article">
              <h2 className="ts-compare-art-title" style={headingStyle}>
                {copy.headlineStart} {copy.headlineAccent} {copy.headlineEnd}
              </h2>
              <div className="ts-compare-art-meta" style={bodyStyle}>
                Design Engineering · 5 min read
              </div>
              <p className="ts-compare-art-p" style={bodyStyle}>
                {copy.bodyLead}
              </p>
              <p className="ts-compare-art-p" style={bodyStyle}>
                {copy.bodySecond}
              </p>
            </div>
          )}

          {context === 'card' && (
            <div className="ts-compare-card-demo">
              <div className="ts-compare-card-top">
                <span className="ts-compare-card-tag">Pro Studio</span>
                <span className="ts-compare-card-price" style={headingStyle}>
                  $29<span>/mo</span>
                </span>
              </div>
              <h2 className="ts-compare-card-title" style={headingStyle}>
                Complete Design System Kit
              </h2>
              <p className="ts-compare-card-desc" style={bodyStyle}>
                Variable webfont tokens, fluid clamp() hierarchies, and
                optical spacing tuned for modern interfaces.
              </p>
              <div className="ts-compare-card-row" style={bodyStyle}>
                <span>Weights</span>
                <strong>
                  {typo.heading.weight} / {typo.body.weight}
                </strong>
              </div>
              <div className="ts-compare-card-row" style={bodyStyle}>
                <span>Line Height</span>
                <strong>
                  {typo.heading.lineHeight.toFixed(2)} /{' '}
                  {typo.body.lineHeight.toFixed(2)}
                </strong>
              </div>
            </div>
          )}
        </div>

        <div className="ts-compare-pane-meta">
          <span>
            H: {typo.heading.family} ({typo.heading.weight})
          </span>
          <span>
            B: {typo.body.family} ({typo.body.weight})
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      className="ts-preview-inner ts-compare-wrap"
      aria-label="Side-by-side typography pairing comparison"
    >
      <div className="ts-compare-toolbar">
        <div>
          <h1 className="ts-compare-title">Compare A vs B</h1>
          <p className="ts-compare-subtitle">
            Evaluate your active pairing side by side against any preset or saved finalist.
          </p>
        </div>

        <div className="ts-compare-controls">
          <div className="ts-compare-ctx-tabs" role="tablist" aria-label="Comparison context">
            {(['hero', 'article', 'card'] as CompareContext[]).map((ctx) => (
              <button
                key={ctx}
                id={`compare-ctx-${ctx}`}
                type="button"
                role="tab"
                aria-selected={context === ctx}
                className={`ts-anatomy-btn${context === ctx ? ' is-active' : ''}`}
                onClick={() => setContext(ctx)}
              >
                {ctx === 'hero' ? 'Hero' : ctx === 'article' ? 'Article' : 'UI Card'}
              </button>
            ))}
          </div>

          <select
            id="select-compare-b"
            className="ts-compare-select"
            value={compareBId}
            onChange={(e) => setCompareBId(e.target.value)}
            aria-label="Choose Pairing B to compare against"
          >
            {CURATED_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                B: {p.name} ({p.subtitle})
              </option>
            ))}
          </select>
        </div>
      </div>

      {savedPresets.length > 0 && (
        <div className="ts-compare-saved-bar">
          <span className="ts-compare-saved-label">Compare with Saved:</span>
          {savedPresets.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`ts-cat-pill${compareBId === p.id ? ' is-active' : ''}`}
              onClick={() => setCompareBId(p.id)}
            >
              {p.name}
            </button>
          ))}
        </div>
      )}

      <div className="ts-compare-grid">
        {renderSpecimenPane(
          'Pairing A · Active',
          `${activeTypography.heading.family} + ${activeTypography.body.family}`,
          activeTypography,
          <span className="ts-compare-active-pill">
            <Check size={12} strokeWidth={2.2} />
            <span>Active</span>
          </span>
        )}

        {renderSpecimenPane(
          'Pairing B · Challenger',
          `${presetB.heading.family} + ${presetB.body.family}`,
          { heading: presetB.heading, body: presetB.body },
          <button
            id="btn-adopt-compare-b"
            type="button"
            className="ts-compare-use-btn"
            onClick={() => {
              const prevActive = activePresetId;
              onAdoptPreset(presetB.id);
              setCompareBId(prevActive);
            }}
          >
            <ArrowLeftRight size={12} strokeWidth={1.8} />
            <span>Make Active</span>
          </button>
        )}
      </div>
    </section>
  );
}
