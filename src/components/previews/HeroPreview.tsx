import { ChevronRight } from 'lucide-react';
import type { SpecimenCopy, TypographyState } from '../../types/typography';
import { computeClampPx } from '../../utils/codeExport';

interface HeroPreviewProps {
  copy: SpecimenCopy;
  typography: TypographyState;
  stageWidthPx: number;
  onJumpToScale: () => void;
  onOpenExport: () => void;
}

export function HeroPreview({
  copy,
  typography,
  stageWidthPx,
  onJumpToScale,
  onOpenExport,
}: HeroPreviewProps) {
  const displayPx = computeClampPx(typography.heading.clamp, stageWidthPx);
  const bodyPx = computeClampPx(typography.body.clamp, stageWidthPx);
  const ratio = (displayPx / Math.max(1, bodyPx)).toFixed(2);

  return (
    <article className="ts-preview-inner" aria-label="Hero specimen">
      <div className="ts-hero-stack">
        <div className="spec-eyebrow ts-hero-kicker">{copy.kicker}</div>

        <h1 className="spec-heading ts-hero-headline">
          {copy.headlineStart}{' '}
          {copy.headlineAccent && (
            <em className="ts-hero-accent">{copy.headlineAccent}</em>
          )}{' '}
          {copy.headlineEnd}
        </h1>

        <p className="spec-body ts-hero-subhead">{copy.subhead}</p>

        <div className="ts-hero-actions">
          <button
            id="btn-hero-primary"
            type="button"
            className="ts-btn-primary"
            onClick={onOpenExport}
          >
            <span>Export Tokens</span>
          </button>

          <button
            id="btn-hero-secondary"
            type="button"
            className="ts-btn-secondary"
            onClick={onJumpToScale}
          >
            <span>Inspect Type Scale</span>
            <ChevronRight size={16} strokeWidth={1.8} />
          </button>
        </div>

        <div className="ts-hero-meta-grid">
          <div>
            <div className="ts-meta-cell-label">Display</div>
            <div className="ts-meta-cell-value">
              {typography.heading.family} · {typography.heading.weight}
            </div>
          </div>

          <div>
            <div className="ts-meta-cell-label">Body</div>
            <div className="ts-meta-cell-value">
              {typography.body.family} · {typography.body.weight}
            </div>
          </div>

          <div>
            <div className="ts-meta-cell-label">Type Scale</div>
            <div className="ts-meta-cell-value">
              {displayPx.toFixed(1)}px / {bodyPx.toFixed(1)}px ({ratio}×)
            </div>
          </div>

          <div>
            <div className="ts-meta-cell-label">Line Height</div>
            <div className="ts-meta-cell-value">
              {typography.heading.lineHeight.toFixed(2)} /{' '}
              {typography.body.lineHeight.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
