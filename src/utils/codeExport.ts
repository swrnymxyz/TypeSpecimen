import { FONT_MAP, getFontFallbackStack } from '../data/presets';
import type { ClampConfig, ThemeMode, TypographyState } from '../types/typography';
import { buildGoogleFontsUrl } from './fontLoader';

export function formatNum(value: number, maxDecimals = 3): string {
  return Number(value.toFixed(maxDecimals)).toString();
}

export function formatClampCss(clamp: ClampConfig, unit: 'vw' | 'cqi' = 'vw'): string {
  return `clamp(${formatNum(clamp.minRem)}rem, ${formatNum(clamp.preferredVw)}${unit}, ${formatNum(clamp.maxRem)}rem)`;
}

export function scaleClamp(clamp: ClampConfig, factor: number): ClampConfig {
  return {
    minRem: Number((clamp.minRem * factor).toFixed(3)),
    preferredVw: Number((clamp.preferredVw * factor).toFixed(3)),
    maxRem: Number((clamp.maxRem * factor).toFixed(3)),
  };
}

export function computeClampPx(clamp: ClampConfig, viewportWidthPx: number, rootPx = 16): number {
  const minPx = clamp.minRem * rootPx;
  const maxPx = clamp.maxRem * rootPx;
  const preferredPx = (clamp.preferredVw / 100) * viewportWidthPx;
  const lower = Math.min(minPx, maxPx);
  const upper = Math.max(minPx, maxPx);
  return Math.min(upper, Math.max(lower, preferredPx));
}

export function generateCssExport(state: TypographyState, theme: ThemeMode): string {
  const { heading, body } = state;
  const googleFontsUrl = buildGoogleFontsUrl([heading.family, body.family]);
  const headingStack = getFontFallbackStack(heading.family);
  const bodyStack = getFontFallbackStack(body.family);

  const displayClamp = formatClampCss(heading.clamp, 'vw');
  const h1Clamp = formatClampCss(scaleClamp(heading.clamp, 0.82), 'vw');
  const h2Clamp = formatClampCss(scaleClamp(heading.clamp, 0.62), 'vw');
  const h3Clamp = formatClampCss(scaleClamp(heading.clamp, 0.45), 'vw');
  const bodyClamp = formatClampCss(body.clamp, 'vw');

  const paletteBlock =
    theme === 'dark'
      ? `  --color-bg: #000000;
  --color-surface: #1C1C1E;
  --color-ink: #F5F5F7;
  --color-muted: #A1A1A6;
  --color-accent: #0A84FF;`
      : `  --color-bg: #F5F5F7;
  --color-surface: #FFFFFF;
  --color-ink: #1D1D1F;
  --color-muted: #6E6E73;
  --color-accent: #0071E3;`;

  return `/* TypeSpecimen — Generated Typography System */
@import url('${googleFontsUrl}');

:root {
  /* Palette (${theme === 'dark' ? 'Dark' : 'Light'}) */
${paletteBlock}

  /* Font Families */
  --font-heading: ${headingStack};
  --font-body: ${bodyStack};

  /* Fluid Type Scale */
  --text-display: ${displayClamp};
  --text-h1: ${h1Clamp};
  --text-h2: ${h2Clamp};
  --text-h3: ${h3Clamp};
  --text-body: ${bodyClamp};
  --text-caption: 0.8125rem;

  /* Optical Tuning */
  --weight-heading: ${heading.weight};
  --style-heading: ${heading.italic ? 'italic' : 'normal'};
  --leading-heading: ${formatNum(heading.lineHeight, 2)};
  --tracking-heading: ${formatNum(heading.letterSpacing, 3)}em;
  --transform-heading: ${heading.textTransform};

  --weight-body: ${body.weight};
  --style-body: ${body.italic ? 'italic' : 'normal'};
  --leading-body: ${formatNum(body.lineHeight, 2)};
  --tracking-body: ${formatNum(body.letterSpacing, 3)}em;
  --transform-body: ${body.textTransform};
}

body {
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-body);
  font-weight: var(--weight-body);
  font-style: var(--style-body);
  line-height: var(--leading-body);
  letter-spacing: var(--tracking-body);
  text-transform: var(--transform-body);
  -webkit-font-smoothing: antialiased;
}

h1, .display {
  font-family: var(--font-heading);
  font-size: var(--text-display);
  font-weight: var(--weight-heading);
  font-style: var(--style-heading);
  line-height: var(--leading-heading);
  letter-spacing: var(--tracking-heading);
  text-transform: var(--transform-heading);
}

h2 {
  font-family: var(--font-heading);
  font-size: var(--text-h2);
  font-weight: var(--weight-heading);
  line-height: calc(var(--leading-heading) + 0.08);
  letter-spacing: var(--tracking-heading);
}

.eyebrow {
  font-family: var(--font-body);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-muted);
}`;
}

export function generateTailwindExport(state: TypographyState): string {
  const { heading, body } = state;
  const googleFontsUrl = buildGoogleFontsUrl([heading.family, body.family]);

  const headingFallback = FONT_MAP[heading.family]?.category === 'serif'
    ? `['"${heading.family}"', 'Georgia', 'serif']`
    : FONT_MAP[heading.family]?.category === 'monospace'
      ? `['"${heading.family}"', 'ui-monospace', 'monospace']`
      : `['"${heading.family}"', 'system-ui', 'sans-serif']`;

  const bodyFallback = FONT_MAP[body.family]?.category === 'serif'
    ? `['"${body.family}"', 'Georgia', 'serif']`
    : FONT_MAP[body.family]?.category === 'monospace'
      ? `['"${body.family}"', 'ui-monospace', 'monospace']`
      : `['"${body.family}"', 'system-ui', 'sans-serif']`;

  const displayClamp = formatClampCss(heading.clamp, 'vw');
  const h1Clamp = formatClampCss(scaleClamp(heading.clamp, 0.82), 'vw');
  const h2Clamp = formatClampCss(scaleClamp(heading.clamp, 0.62), 'vw');
  const bodyClamp = formatClampCss(body.clamp, 'vw');

  return `/* 1. Include in your HTML <head> or main CSS */
/* @import url('${googleFontsUrl}'); */

/* 2. Tailwind CSS v4 (@theme in index.css) */
@theme {
  --font-heading: "${heading.family}", ${FONT_MAP[heading.family]?.category ?? 'sans-serif'};
  --font-body: "${body.family}", ${FONT_MAP[body.family]?.category ?? 'sans-serif'};

  --text-display: ${displayClamp};
  --text-display--line-height: ${formatNum(heading.lineHeight, 2)};
  --text-display--letter-spacing: ${formatNum(heading.letterSpacing, 3)}em;

  --text-h1: ${h1Clamp};
  --text-h2: ${h2Clamp};

  --text-body: ${bodyClamp};
  --text-body--line-height: ${formatNum(body.lineHeight, 2)};
  --text-body--letter-spacing: ${formatNum(body.letterSpacing, 3)}em;
}

/* 3. Tailwind CSS v3 (tailwind.config.js) */
export default {
  theme: {
    extend: {
      fontFamily: {
        heading: ${headingFallback},
        body: ${bodyFallback},
      },
      fontSize: {
        display: ['${displayClamp}', {
          lineHeight: '${formatNum(heading.lineHeight, 2)}',
          letterSpacing: '${formatNum(heading.letterSpacing, 3)}em',
          fontWeight: '${heading.weight}',
        }],
        h1: ['${h1Clamp}', {
          lineHeight: '${formatNum(heading.lineHeight + 0.04, 2)}',
          letterSpacing: '${formatNum(heading.letterSpacing, 3)}em',
        }],
        h2: ['${h2Clamp}', {
          lineHeight: '${formatNum(heading.lineHeight + 0.1, 2)}',
          letterSpacing: '${formatNum(heading.letterSpacing * 0.8, 3)}em',
        }],
        body: ['${bodyClamp}', {
          lineHeight: '${formatNum(body.lineHeight, 2)}',
          letterSpacing: '${formatNum(body.letterSpacing, 3)}em',
        }],
      },
      lineHeight: {
        heading: '${formatNum(heading.lineHeight, 2)}',
        body: '${formatNum(body.lineHeight, 2)}',
      },
      letterSpacing: {
        heading: '${formatNum(heading.letterSpacing, 3)}em',
        body: '${formatNum(body.letterSpacing, 3)}em',
      },
    },
  },
};`;
}
