import type { SpecimenCopy, TypographyState } from '../../types/typography';
import { computeClampPx } from '../../utils/codeExport';

interface PosterPreviewProps {
  copy: SpecimenCopy;
  typography: TypographyState;
  stageWidthPx: number;
}

export function PosterPreview({
  copy,
  typography,
  stageWidthPx,
}: PosterPreviewProps) {
  const displayPx = computeClampPx(typography.heading.clamp, stageWidthPx);

  return (
    <article className="ts-preview-inner ts-poster-wrap" aria-label="Brand poster specimen">
      <div className="ts-poster-frame">
        <div className="ts-poster-top-bar">
          <span className="ts-poster-tag">{copy.kicker}</span>
          <span className="ts-poster-edition">
            {typography.heading.family} · {typography.heading.weight}
          </span>
        </div>

        <div className="ts-poster-hero-zone">
          <h1 className="spec-heading ts-poster-headline">
            {copy.headlineStart}{' '}
            {copy.headlineAccent && (
              <em className="ts-hero-accent">{copy.headlineAccent}</em>
            )}{' '}
            {copy.headlineEnd}
          </h1>

          <div className="ts-poster-accent-block" aria-hidden="true">
            <span
              className="ts-poster-monogram"
              style={{
                fontFamily: 'var(--spec-heading-font)',
                fontWeight: typography.heading.weight,
                fontStyle: typography.heading.italic ? 'italic' : 'normal',
              }}
            >
              Ag
            </span>
            <span className="ts-poster-accent-caption">
              {displayPx.toFixed(0)}px Display
            </span>
          </div>
        </div>

        <div className="ts-poster-grid">
          <div className="ts-poster-col">
            <div className="ts-poster-col-label">Concept</div>
            <p className="spec-body ts-poster-copy">{copy.subhead}</p>
          </div>

          <div className="ts-poster-col">
            <div className="ts-poster-col-label">Pairing Notes</div>
            <p className="spec-body ts-poster-copy">
              Headline set in <strong>{typography.heading.family}</strong> with
              supporting details in <strong>{typography.body.family}</strong> at{' '}
              {typography.body.lineHeight.toFixed(2)} leading.
            </p>
          </div>
        </div>

        <div className="ts-poster-footer">
          <div className="ts-poster-meta-item">
            <span className="ts-poster-meta-key">Typeface A</span>
            <span className="ts-poster-meta-val">{typography.heading.family}</span>
          </div>
          <div className="ts-poster-meta-item">
            <span className="ts-poster-meta-key">Typeface B</span>
            <span className="ts-poster-meta-val">{typography.body.family}</span>
          </div>
          <div className="ts-poster-meta-item">
            <span className="ts-poster-meta-key">Tracking</span>
            <span className="ts-poster-meta-val">
              {typography.heading.letterSpacing.toFixed(3)}em
            </span>
          </div>
          <div className="ts-poster-meta-item">
            <span className="ts-poster-meta-key">Specimen</span>
            <span className="ts-poster-meta-val">A2 / Digital Cover</span>
          </div>
        </div>
      </div>
    </article>
  );
}
