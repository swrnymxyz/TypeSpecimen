import type { FontOption, SpecimenCopy, TypePreset } from '../types/typography';

export const FONT_CATALOG: FontOption[] = [
  {
    family: 'Plus Jakarta Sans',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800],
    hasItalic: true,
    classification: 'Geometric Sans',
  },
  {
    family: 'Inter',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'UI Neo-Grotesque',
  },
  {
    family: 'Instrument Serif',
    category: 'serif',
    weights: [400],
    hasItalic: true,
    classification: 'Editorial Serif',
  },
  {
    family: 'DM Sans',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Clean Geometric',
  },
  {
    family: 'Space Grotesk',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: false,
    classification: 'Tech Grotesk',
  },
  {
    family: 'Work Sans',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Neutral Sans',
  },
  {
    family: 'Fraunces',
    category: 'serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Soft Optical Serif',
  },
  {
    family: 'Source Sans 3',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Humanist Reading',
  },
  {
    family: 'Bricolage Grotesque',
    category: 'sans-serif',
    weights: [400, 500, 600, 700, 800],
    hasItalic: false,
    classification: 'Expressive Grotesk',
  },
  {
    family: 'JetBrains Mono',
    category: 'monospace',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Developer Mono',
  },
  {
    family: 'Syne',
    category: 'sans-serif',
    weights: [400, 500, 600, 700, 800],
    hasItalic: false,
    classification: 'Wide Display',
  },
  {
    family: 'Manrope',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800],
    hasItalic: false,
    classification: 'Modern UI Sans',
  },
  {
    family: 'Newsreader',
    category: 'serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Reading Serif',
  },
  {
    family: 'IBM Plex Mono',
    category: 'monospace',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Technical Mono',
  },
];

export const FONT_MAP: Record<string, FontOption> = Object.fromEntries(
  FONT_CATALOG.map((f) => [f.family, f])
);

export const CURATED_PRESETS: TypePreset[] = [
  {
    id: 'product-clean',
    name: 'Product Clean',
    subtitle: 'Plus Jakarta Sans + Inter',
    tag: 'Modern UI',
    heading: {
      family: 'Plus Jakarta Sans',
      weight: 600,
      italic: false,
      lineHeight: 1.06,
      letterSpacing: -0.032,
      textTransform: 'none',
      clamp: { minRem: 2.35, preferredVw: 5.2, maxRem: 4.5 },
    },
    body: {
      family: 'Inter',
      weight: 400,
      italic: false,
      lineHeight: 1.58,
      letterSpacing: -0.011,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.15, maxRem: 1.0625 },
    },
  },
  {
    id: 'editorial-contrast',
    name: 'Editorial Contrast',
    subtitle: 'Instrument Serif + DM Sans',
    tag: 'High Contrast Serif',
    heading: {
      family: 'Instrument Serif',
      weight: 400,
      italic: false,
      lineHeight: 1.02,
      letterSpacing: -0.015,
      textTransform: 'none',
      clamp: { minRem: 2.75, preferredVw: 6.2, maxRem: 5.35 },
    },
    body: {
      family: 'DM Sans',
      weight: 400,
      italic: false,
      lineHeight: 1.6,
      letterSpacing: -0.005,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.15, maxRem: 1.0625 },
    },
  },
  {
    id: 'swiss-grotesk',
    name: 'Geometric Grotesk',
    subtitle: 'Space Grotesk + Work Sans',
    tag: 'Architectural Sans',
    heading: {
      family: 'Space Grotesk',
      weight: 600,
      italic: false,
      lineHeight: 1.05,
      letterSpacing: -0.035,
      textTransform: 'none',
      clamp: { minRem: 2.3, preferredVw: 5.1, maxRem: 4.4 },
    },
    body: {
      family: 'Work Sans',
      weight: 400,
      italic: false,
      lineHeight: 1.62,
      letterSpacing: -0.005,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.15, maxRem: 1.0625 },
    },
  },
  {
    id: 'warm-editorial',
    name: 'Warm Optical',
    subtitle: 'Fraunces + Source Sans 3',
    tag: 'Soft Book Serif',
    heading: {
      family: 'Fraunces',
      weight: 500,
      italic: false,
      lineHeight: 1.08,
      letterSpacing: -0.025,
      textTransform: 'none',
      clamp: { minRem: 2.35, preferredVw: 5.0, maxRem: 4.5 },
    },
    body: {
      family: 'Source Sans 3',
      weight: 400,
      italic: false,
      lineHeight: 1.64,
      letterSpacing: 0,
      textTransform: 'none',
      clamp: { minRem: 1.0, preferredVw: 1.2, maxRem: 1.125 },
    },
  },
  {
    id: 'developer-studio',
    name: 'Developer Studio',
    subtitle: 'Bricolage Grotesque + JetBrains Mono',
    tag: 'Grotesk + Mono',
    heading: {
      family: 'Bricolage Grotesque',
      weight: 600,
      italic: false,
      lineHeight: 1.04,
      letterSpacing: -0.03,
      textTransform: 'none',
      clamp: { minRem: 2.35, preferredVw: 5.2, maxRem: 4.5 },
    },
    body: {
      family: 'JetBrains Mono',
      weight: 400,
      italic: false,
      lineHeight: 1.68,
      letterSpacing: -0.015,
      textTransform: 'none',
      clamp: { minRem: 0.875, preferredVw: 1.0, maxRem: 0.96 },
    },
  },
  {
    id: 'bold-display',
    name: 'Bold Display',
    subtitle: 'Syne + Manrope',
    tag: 'Wide Poster',
    heading: {
      family: 'Syne',
      weight: 700,
      italic: false,
      lineHeight: 1.04,
      letterSpacing: -0.03,
      textTransform: 'none',
      clamp: { minRem: 2.15, preferredVw: 4.8, maxRem: 4.25 },
    },
    body: {
      family: 'Manrope',
      weight: 400,
      italic: false,
      lineHeight: 1.6,
      letterSpacing: -0.008,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.15, maxRem: 1.0625 },
    },
  },
];

export const DEFAULT_COPY: SpecimenCopy = {
  kicker: 'Typography System',
  headlineStart: 'Clarity in',
  headlineAccent: 'every',
  headlineEnd: 'detail.',
  subhead:
    'Preview font pairings, tune fluid clamp() scales, and test real interface layouts before shipping a single line of CSS.',
  bodyLead:
    'Great interface typography feels effortless. When display weights, tracking, and line height are balanced together, content reads naturally at every screen size without competing for attention.',
  bodySecond:
    'Fluid CSS clamp() scaling removes abrupt breakpoint jumps—keeping headlines commanding on desktop displays while remaining comfortable and scannable on compact mobile screens.',
};

export function getFontFallbackStack(family: string): string {
  const option = FONT_MAP[family];
  if (!option) return `'${family}', -apple-system, BlinkMacSystemFont, sans-serif`;
  if (option.category === 'serif') {
    return `'${family}', Georgia, 'Times New Roman', serif`;
  }
  if (option.category === 'monospace') {
    return `'${family}', ui-monospace, SFMono-Regular, Menlo, monospace`;
  }
  return `'${family}', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif`;
}
