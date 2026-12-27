import { FONT_MAP, getFontFallbackStack } from '../data/presets';
import type {
  BrandColors,
  ClampConfig,
  CustomFontMeta,
  ModularScaleId,
  OpenTypeFeatures,
  ThemeMode,
  TypographyState,
} from '../types/typography';
import {
  buildFontFeatureSettings,
  getEffectiveSurfaceColors,
  getScaleMultipliers,
} from './designTools';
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

export interface ExportOptions {
  scaleId?: ModularScaleId;
  openType?: OpenTypeFeatures;
  brandColors?: BrandColors;
  customFonts?: CustomFontMeta[];
}

export function generateCssExport(
  state: TypographyState,
  theme: ThemeMode,
  options: ExportOptions = {}
): string {
  const { heading, body } = state;
  const scaleId = options.scaleId ?? 'custom';
  const mult = getScaleMultipliers(scaleId);
  const openType = options.openType;
  const brandColors = options.brandColors ?? {
    enabled: false,
    background: '#FFFFFF',
    ink: '#1D1D1F',
    accent: '#0066CC',
  };
  const customFonts = options.customFonts ?? [];
  const customNames = new Set(customFonts.map((f) => f.family));

  const googleFamilies = [heading.family, body.family].filter(
    (fam) => !customNames.has(fam)
  );
  const importLine =
    googleFamilies.length > 0
      ? `@import url('${buildGoogleFontsUrl(googleFamilies)}');`
      : '/* Using custom uploaded local fonts */';

  const customFaceStubs = customFonts
    .filter((f) => f.family === heading.family || f.family === body.family)
    .map(
      (f) => `@font-face {
  font-family: '${f.family}';
  src: url('./fonts/${f.fileName}') format('${f.format}');
  font-display: swap;
}`
    )
    .join('\n\n');

  const headingStack = getFontFallbackStack(heading.family);
  const bodyStack = getFontFallbackStack(body.family);

  const displayClamp = formatClampCss(heading.clamp, 'vw');
  const h1Clamp = formatClampCss(scaleClamp(heading.clamp, mult.h1), 'vw');
  const h2Clamp = formatClampCss(scaleClamp(heading.clamp, mult.h2), 'vw');
  const h3Clamp = formatClampCss(scaleClamp(heading.clamp, mult.h3), 'vw');
  const bodyClamp = formatClampCss(body.clamp, 'vw');

  const surface = getEffectiveSurfaceColors(theme, brandColors);
  const paletteLabel = brandColors.enabled
    ? 'Custom Brand Palette'
    : theme === 'dark'
      ? 'Dark'
      : 'Light';

  const openTypeCss = openType
    ? `
  /* OpenType Features */
  --font-features: ${buildFontFeatureSettings(openType)};
  --font-optical-sizing: ${openType.opsz ? 'auto' : 'none'};`
    : '';

  const openTypeRule = openType
    ? `  font-feature-settings: var(--font-features);
  font-optical-sizing: var(--font-optical-sizing);
  font-variant-numeric: ${openType.tnum ? 'tabular-nums' : 'normal'};\n`
    : '';

  return `/* TypeSpecimen — Generated Typography System */
${importLine}${customFaceStubs ? `\n\n${customFaceStubs}` : ''}

:root {
  /* Palette (${paletteLabel}) */
  --color-bg: ${surface.background};
  --color-ink: ${surface.ink};
  --color-muted: ${surface.secondary};
  --color-accent: ${surface.accent};

  /* Font Families */
  --font-heading: ${headingStack};
  --font-body: ${bodyStack};

  /* Fluid Type Scale (${scaleId}) */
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
  --transform-body: ${body.textTransform};${openTypeCss}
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
${openTypeRule}  -webkit-font-smoothing: antialiased;
}

h1, .display {
  font-family: var(--font-heading);
  font-size: var(--text-display);
  font-weight: var(--weight-heading);
  font-style: var(--style-heading);
  line-height: var(--leading-heading);
  letter-spacing: var(--tracking-heading);
  text-transform: var(--transform-heading);
${openTypeRule}}

h2 {
  font-family: var(--font-heading);
  font-size: var(--text-h2);
  font-weight: var(--weight-heading);
  line-height: calc(var(--leading-heading) + 0.08);
  letter-spacing: var(--tracking-heading);
}

.eyebrow {
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--color-accent);
}`;
}

export function generateTailwindExport(
  state: TypographyState,
  options: ExportOptions = {}
): string {
  const { heading, body } = state;
  const scaleId = options.scaleId ?? 'custom';
  const mult = getScaleMultipliers(scaleId);
  const customNames = new Set((options.customFonts ?? []).map((f) => f.family));
  const googleFamilies = [heading.family, body.family].filter(
    (fam) => !customNames.has(fam)
  );
  const googleFontsUrl =
    googleFamilies.length > 0 ? buildGoogleFontsUrl(googleFamilies) : null;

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
  const h1Clamp = formatClampCss(scaleClamp(heading.clamp, mult.h1), 'vw');
  const h2Clamp = formatClampCss(scaleClamp(heading.clamp, mult.h2), 'vw');
  const h3Clamp = formatClampCss(scaleClamp(heading.clamp, mult.h3), 'vw');
  const bodyClamp = formatClampCss(body.clamp, 'vw');

  return `/* 1. Include in your HTML <head> or main CSS */
${googleFontsUrl ? `/* @import url('${googleFontsUrl}'); */` : '/* Load your custom uploaded @font-face files */'}

/* 2. Tailwind CSS v4 (@theme in index.css) */
@theme {
  --font-heading: "${heading.family}", ${FONT_MAP[heading.family]?.category ?? 'sans-serif'};
  --font-body: "${body.family}", ${FONT_MAP[body.family]?.category ?? 'sans-serif'};

  --text-display: ${displayClamp};
  --text-display--line-height: ${formatNum(heading.lineHeight, 2)};
  --text-display--letter-spacing: ${formatNum(heading.letterSpacing, 3)}em;

  --text-h1: ${h1Clamp};
  --text-h2: ${h2Clamp};
  --text-h3: ${h3Clamp};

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
        h3: ['${h3Clamp}', {
          lineHeight: '${formatNum(heading.lineHeight + 0.16, 2)}',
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

export function generateDesignTokensJson(
  state: TypographyState,
  theme: ThemeMode,
  options: ExportOptions = {}
): string {
  const { heading, body } = state;
  const scaleId = options.scaleId ?? 'custom';
  const mult = getScaleMultipliers(scaleId);
  const surface = getEffectiveSurfaceColors(
    theme,
    options.brandColors ?? {
      enabled: false,
      background: '#FFFFFF',
      ink: '#1D1D1F',
      accent: '#0066CC',
    }
  );

  const tokens = {
    $schema: 'https://tr.designtokens.org/format/',
    color: {
      background: { $type: 'color', $value: surface.background },
      ink: { $type: 'color', $value: surface.ink },
      accent: { $type: 'color', $value: surface.accent },
    },
    typography: {
      fontFamily: {
        heading: { $type: 'fontFamily', $value: [heading.family] },
        body: { $type: 'fontFamily', $value: [body.family] },
      },
      fontWeight: {
        heading: { $type: 'fontWeight', $value: heading.weight },
        body: { $type: 'fontWeight', $value: body.weight },
      },
      fontSize: {
        display: { $type: 'dimension', $value: formatClampCss(heading.clamp, 'vw') },
        h1: { $type: 'dimension', $value: formatClampCss(scaleClamp(heading.clamp, mult.h1), 'vw') },
        h2: { $type: 'dimension', $value: formatClampCss(scaleClamp(heading.clamp, mult.h2), 'vw') },
        h3: { $type: 'dimension', $value: formatClampCss(scaleClamp(heading.clamp, mult.h3), 'vw') },
        body: { $type: 'dimension', $value: formatClampCss(body.clamp, 'vw') },
        caption: { $type: 'dimension', $value: '0.8125rem' },
      },
      lineHeight: {
        heading: { $type: 'number', $value: Number(formatNum(heading.lineHeight, 2)) },
        body: { $type: 'number', $value: Number(formatNum(body.lineHeight, 2)) },
      },
      letterSpacing: {
        heading: { $type: 'dimension', $value: `${formatNum(heading.letterSpacing, 3)}em` },
        body: { $type: 'dimension', $value: `${formatNum(body.letterSpacing, 3)}em` },
      },
      scaleRatio: { $type: 'string', $value: scaleId },
      ...(options.openType
        ? {
            openType: {
              $type: 'string',
              $value: buildFontFeatureSettings(options.openType),
            },
          }
        : {}),
    },
  };

  return JSON.stringify(tokens, null, 2);
}
