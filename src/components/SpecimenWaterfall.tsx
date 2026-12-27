import type { ModularScaleId, TypographyState } from '../types/typography';
import { computeClampPx, scaleClamp } from '../utils/codeExport';
import { getScaleMultipliers, MODULAR_SCALES } from '../utils/designTools';

interface SpecimenWaterfallProps {
  typography: TypographyState;
  scaleId: ModularScaleId;
  stageWidthPx: number;
}

export function SpecimenWaterfall({
  typography,
  scaleId,
  stageWidthPx,
}: SpecimenWaterfallProps) {
  const mult = getScaleMultipliers(scaleId);
  const scaleMeta = MODULAR_SCALES.find((m) => m.id === scaleId);

  const displayPx = computeClampPx(typography.heading.clamp, stageWidthPx);
  const h1Px = computeClampPx(scaleClamp(typography.heading.clamp, mult.h1), stageWidthPx);
  const h2Px = computeClampPx(scaleClamp(typography.heading.clamp, mult.h2), stageWidthPx);
  const h3Px = computeClampPx(scaleClamp(typography.heading.clamp, mult.h3), stageWidthPx);
  const bodyPx = computeClampPx(typography.body.clamp, stageWidthPx);

  const rungs = [
    {
      token: 'Display',
      role: 'heading' as const,
      cssVar: 'var(--spec-display-size)',
      px: displayPx,
      lh: typography.heading.lineHeight,
      sample: 'Designed for effortless clarity',
    },
    {
      token: 'Title 1',
      role: 'heading' as const,
      cssVar: 'var(--spec-h1-size)',
      px: h1Px,
      lh: Number((typography.heading.lineHeight + 0.04).toFixed(2)),
      sample: 'Balanced proportion at every scale',
    },
    {
      token: 'Title 2',
      role: 'heading' as const,
      cssVar: 'var(--spec-h2-size)',
      px: h2Px,
      lh: Number((typography.heading.lineHeight + 0.1).toFixed(2)),
      sample: 'Fluid transitions between desktop and mobile',
    },
    {
      token: 'Title 3',
      role: 'heading' as const,
      cssVar: 'var(--spec-h3-size)',
      px: h3Px,
      lh: Number((typography.heading.lineHeight + 0.16).toFixed(2)),
      sample: 'Clean section headings and card titles',
    },
    {
      token: 'Body',
      role: 'body' as const,
      cssVar: 'var(--spec-body-size)',
      px: bodyPx,
      lh: typography.body.lineHeight,
      sample:
        'Readable body copy stays comfortable across long paragraphs and compact UI controls.',
    },
    {
      token: 'Caption',
      role: 'body' as const,
      cssVar: '0.8125rem',
      px: 13,
      lh: 1.5,
      sample: 'Secondary metadata, timestamps, and subtle interface descriptions.',
      muted: true,
    },
    {
      token: 'Monospace',
      role: 'mono' as const,
      cssVar: '0.75rem',
      px: 12,
      lh: 1.45,
      sample: '0123456789 · font-size: clamp(2.35rem, 5.2vw, 4.5rem);',
    },
  ];

  return (
    <section
      id="specimen-waterfall"
      className="ts-lower-section"
      aria-labelledby="waterfall-heading"
    >
      <div className="ts-lower-header">
        <h2 id="waterfall-heading" className="ts-lower-title">
          Type Scale
        </h2>
        <div className="ts-section-meta">
          {scaleMeta && scaleMeta.ratio ? `${scaleMeta.label} · ` : ''}
          Live sizes at {Math.round(stageWidthPx)}px
        </div>
      </div>

      <div className="ts-waterfall-list">
        {rungs.map((rung) => (
          <div key={rung.token} className="ts-waterfall-row">
            <div className="ts-waterfall-meta">
              <span className="ts-waterfall-token">{rung.token}</span>
              <span className="ts-waterfall-metrics">
                {rung.px.toFixed(1)}px · {rung.lh.toFixed(2)}
              </span>
            </div>

            <div
              className={
                rung.role === 'heading'
                  ? 'ts-waterfall-sample spec-heading'
                  : rung.role === 'body'
                    ? 'ts-waterfall-sample spec-body'
                    : 'ts-waterfall-sample'
              }
              style={{
                fontSize: rung.cssVar,
                lineHeight: rung.lh,
                color: rung.muted ? 'var(--ink-secondary)' : undefined,
                fontFamily:
                  rung.role === 'mono' ? 'var(--ui-font-mono)' : undefined,
              }}
            >
              {rung.sample}
            </div>
          </div>
        ))}
      </div>

      <div className="ts-glyph-grid">
        <div className="ts-glyph-box">
          <div className="ts-glyph-head">
            <span>Heading</span>
            <span>
              {typography.heading.family} · {typography.heading.weight}
            </span>
          </div>
          <div
            className="ts-glyph-chars spec-heading"
            style={{ fontSize: '1.25rem', lineHeight: 1.48 }}
          >
            Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww
            Xx Yy Zz 0123456789 fi fl ff
          </div>
        </div>

        <div className="ts-glyph-box">
          <div className="ts-glyph-head">
            <span>Body</span>
            <span>
              {typography.body.family} · {typography.body.weight}
            </span>
          </div>
          <div
            className="ts-glyph-chars spec-body"
            style={{ fontSize: '1rem', lineHeight: 1.65 }}
          >
            Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww
            Xx Yy Zz 0123456789 fi fl ff
          </div>
        </div>
      </div>
    </section>
  );
}
