import type { TypographyState } from '../types/typography';
import { computeClampPx, scaleClamp } from '../utils/codeExport';

interface SpecimenWaterfallProps {
  typography: TypographyState;
  stageWidthPx: number;
}

export function SpecimenWaterfall({
  typography,
  stageWidthPx,
}: SpecimenWaterfallProps) {
  const displayPx = computeClampPx(typography.heading.clamp, stageWidthPx);
  const h1Px = computeClampPx(scaleClamp(typography.heading.clamp, 0.82), stageWidthPx);
  const h2Px = computeClampPx(scaleClamp(typography.heading.clamp, 0.62), stageWidthPx);
  const h3Px = computeClampPx(scaleClamp(typography.heading.clamp, 0.45), stageWidthPx);
  const bodyPx = computeClampPx(typography.body.clamp, stageWidthPx);

  const rungs = [
    {
      token: 'Display',
      role: 'heading' as const,
      cssVar: 'var(--spec-display-size)',
      px: displayPx,
      lh: typography.heading.lineHeight,
      sample: 'The quick brown fox jumps over the lazy dog',
    },
    {
      token: 'H1 / Feature',
      role: 'heading' as const,
      cssVar: 'var(--spec-h1-size)',
      px: h1Px,
      lh: Number((typography.heading.lineHeight + 0.04).toFixed(2)),
      sample: 'Swiss editorial clarity through optical restraint',
    },
    {
      token: 'H2 / Section',
      role: 'heading' as const,
      cssVar: 'var(--spec-h2-size)',
      px: h2Px,
      lh: Number((typography.heading.lineHeight + 0.1).toFixed(2)),
      sample: 'Proportional harmony across fluid breakpoints',
    },
    {
      token: 'H3 / Subhead',
      role: 'heading' as const,
      cssVar: 'var(--spec-h3-size)',
      px: h3Px,
      lh: Number((typography.heading.lineHeight + 0.16).toFixed(2)),
      sample: 'Fine hairline spacing and disciplined measure',
    },
    {
      token: 'Body / Copy',
      role: 'body' as const,
      cssVar: 'var(--spec-body-size)',
      px: bodyPx,
      lh: typography.body.lineHeight,
      sample:
        'A calm reading cadence balances x-height, generous leading, and unobtrusive paragraph rhythm.',
    },
    {
      token: 'Caption',
      role: 'body' as const,
      cssVar: '0.8125rem',
      px: 13,
      lh: 1.5,
      sample:
        'Fig. 04 — Optical specimen set at 13px with subtle secondary ink contrast.',
      muted: true,
    },
    {
      token: 'Mono / Meta',
      role: 'mono' as const,
      cssVar: '0.75rem',
      px: 12,
      lh: 1.45,
      sample: 'ISO 216 · 1120PX STAGE · CLAMP FLUID SCALE · WCAG AA',
    },
  ];

  return (
    <section
      id="specimen-waterfall"
      className="ts-lower-section"
      aria-labelledby="waterfall-heading"
    >
      <div className="ts-lower-header">
        <div>
          <div className="ts-lower-kicker">02 / Optical Hierarchy</div>
          <h2 id="waterfall-heading" className="ts-lower-title">
            Specimen Waterfall &amp; Type Scale
          </h2>
        </div>
        <div className="ts-section-meta">
          Live computed at {Math.round(stageWidthPx)}px width
        </div>
      </div>

      <div className="ts-waterfall-list">
        {rungs.map((rung) => (
          <div key={rung.token} className="ts-waterfall-row">
            <div className="ts-waterfall-meta">
              <span className="ts-waterfall-token">{rung.token}</span>
              <span className="ts-waterfall-metrics">
                {rung.px.toFixed(1)}px · LH {rung.lh.toFixed(2)}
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
                letterSpacing: rung.role === 'mono' ? '0.08em' : undefined,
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
            <span>HEADING GLYPHS</span>
            <span>
              {typography.heading.family} · {typography.heading.weight}
            </span>
          </div>
          <div
            className="ts-glyph-chars spec-heading"
            style={{ fontSize: '1.35rem', lineHeight: 1.45 }}
          >
            Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww
            Xx Yy Zz · 0123456789 &amp; % $ —
          </div>
        </div>

        <div className="ts-glyph-box">
          <div className="ts-glyph-head">
            <span>BODY GLYPHS</span>
            <span>
              {typography.body.family} · {typography.body.weight}
            </span>
          </div>
          <div
            className="ts-glyph-chars spec-body"
            style={{ fontSize: '1.05rem', lineHeight: 1.65 }}
          >
            Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww
            Xx Yy Zz · 0123456789 &amp; % $ —
          </div>
        </div>
      </div>
    </section>
  );
}
