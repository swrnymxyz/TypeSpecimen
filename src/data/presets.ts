import type { FontOption, SpecimenCopy, TypePreset } from '../types/typography';

export const FONT_CATALOG: FontOption[] = [
  {
    family: 'Cormorant Garamond',
    category: 'serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Old-Style Display Serif',
  },
  {
    family: 'Playfair Display',
    category: 'serif',
    weights: [400, 500, 600, 700, 800],
    hasItalic: true,
    classification: 'Transitional Serif',
  },
  {
    family: 'Instrument Serif',
    category: 'serif',
    weights: [400],
    hasItalic: true,
    classification: 'Condensed Editorial Serif',
  },
  {
    family: 'Newsreader',
    category: 'serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Optical Reading Serif',
  },
  {
    family: 'Bodoni Moda',
    category: 'serif',
    weights: [400, 500, 600, 700, 800],
    hasItalic: true,
    classification: 'Modern Didone Serif',
  },
  {
    family: 'Fraunces',
    category: 'serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Soft Old-Style Serif',
  },
  {
    family: 'Lora',
    category: 'serif',
    weights: [400, 500, 600, 700],
    hasItalic: true,
    classification: 'Contemporary Book Serif',
  },
  {
    family: 'Syne',
    category: 'sans-serif',
    weights: [400, 500, 600, 700, 800],
    hasItalic: false,
    classification: 'Experimental Display Sans',
  },
  {
    family: 'Inter',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Neo-Grotesque UI Sans',
  },
  {
    family: 'Plus Jakarta Sans',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700, 800],
    hasItalic: true,
    classification: 'Geometric Humanist Sans',
  },
  {
    family: 'DM Sans',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Low-Contrast Geometric Sans',
  },
  {
    family: 'Space Grotesk',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: false,
    classification: 'Proportional Tech Grotesque',
  },
  {
    family: 'Work Sans',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Neutral Editorial Sans',
  },
  {
    family: 'Source Sans 3',
    category: 'sans-serif',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Journalistic Humanist Sans',
  },
  {
    family: 'IBM Plex Mono',
    category: 'monospace',
    weights: [300, 400, 500, 600, 700],
    hasItalic: true,
    classification: 'Technical Monospace',
  },
];

export const FONT_MAP: Record<string, FontOption> = Object.fromEntries(
  FONT_CATALOG.map((f) => [f.family, f])
);

export const CURATED_PRESETS: TypePreset[] = [
  {
    id: 'cormorant-inter',
    name: 'Cormorant + Inter',
    subtitle: 'Cormorant Garamond Italic & Inter',
    tag: 'High-Fashion Editorial',
    heading: {
      family: 'Cormorant Garamond',
      weight: 500,
      italic: false,
      lineHeight: 1.04,
      letterSpacing: -0.025,
      textTransform: 'none',
      clamp: { minRem: 2.5, preferredVw: 5.8, maxRem: 5.25 },
    },
    body: {
      family: 'Inter',
      weight: 400,
      italic: false,
      lineHeight: 1.68,
      letterSpacing: -0.005,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.15, maxRem: 1.0625 },
    },
  },
  {
    id: 'playfair-jakarta',
    name: 'Playfair + Jakarta',
    subtitle: 'Playfair Display Italic & Plus Jakarta Sans',
    tag: 'Modern Magazine',
    heading: {
      family: 'Playfair Display',
      weight: 500,
      italic: false,
      lineHeight: 1.08,
      letterSpacing: -0.02,
      textTransform: 'none',
      clamp: { minRem: 2.25, preferredVw: 5.0, maxRem: 4.5 },
    },
    body: {
      family: 'Plus Jakarta Sans',
      weight: 400,
      italic: false,
      lineHeight: 1.7,
      letterSpacing: 0,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.1, maxRem: 1.0625 },
    },
  },
  {
    id: 'instrument-dm',
    name: 'Instrument + DM Sans',
    subtitle: 'Instrument Serif Italic & DM Sans',
    tag: 'Contemporary Essay',
    heading: {
      family: 'Instrument Serif',
      weight: 400,
      italic: false,
      lineHeight: 1.02,
      letterSpacing: -0.015,
      textTransform: 'none',
      clamp: { minRem: 2.6, preferredVw: 6.2, maxRem: 5.5 },
    },
    body: {
      family: 'DM Sans',
      weight: 400,
      italic: false,
      lineHeight: 1.66,
      letterSpacing: -0.005,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.1, maxRem: 1.0625 },
    },
  },
  {
    id: 'newsreader-space',
    name: 'Newsreader + Space',
    subtitle: 'Newsreader Italic & Space Grotesk',
    tag: 'Literary Tech Journal',
    heading: {
      family: 'Newsreader',
      weight: 400,
      italic: true,
      lineHeight: 1.08,
      letterSpacing: -0.025,
      textTransform: 'none',
      clamp: { minRem: 2.35, preferredVw: 5.2, maxRem: 4.65 },
    },
    body: {
      family: 'Space Grotesk',
      weight: 400,
      italic: false,
      lineHeight: 1.65,
      letterSpacing: -0.01,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.1, maxRem: 1.05 },
    },
  },
  {
    id: 'bodoni-work',
    name: 'Bodoni + Work Sans',
    subtitle: 'Bodoni Moda & Work Sans',
    tag: 'Didone Gallery',
    heading: {
      family: 'Bodoni Moda',
      weight: 500,
      italic: false,
      lineHeight: 1.06,
      letterSpacing: -0.02,
      textTransform: 'none',
      clamp: { minRem: 2.3, preferredVw: 5.1, maxRem: 4.75 },
    },
    body: {
      family: 'Work Sans',
      weight: 400,
      italic: false,
      lineHeight: 1.68,
      letterSpacing: 0,
      textTransform: 'none',
      clamp: { minRem: 0.95, preferredVw: 1.15, maxRem: 1.0625 },
    },
  },
  {
    id: 'syne-plex',
    name: 'Syne + IBM Plex Mono',
    subtitle: 'Syne & IBM Plex Mono',
    tag: 'Avant-Garde Specimen',
    heading: {
      family: 'Syne',
      weight: 700,
      italic: false,
      lineHeight: 1.04,
      letterSpacing: -0.035,
      textTransform: 'none',
      clamp: { minRem: 2.15, preferredVw: 4.8, maxRem: 4.35 },
    },
    body: {
      family: 'IBM Plex Mono',
      weight: 400,
      italic: false,
      lineHeight: 1.72,
      letterSpacing: -0.01,
      textTransform: 'none',
      clamp: { minRem: 0.875, preferredVw: 1.0, maxRem: 0.975 },
    },
  },
  {
    id: 'fraunces-source',
    name: 'Fraunces + Source Sans',
    subtitle: 'Fraunces Italic & Source Sans 3',
    tag: 'Editorial Print',
    heading: {
      family: 'Fraunces',
      weight: 400,
      italic: false,
      lineHeight: 1.06,
      letterSpacing: -0.025,
      textTransform: 'none',
      clamp: { minRem: 2.35, preferredVw: 5.1, maxRem: 4.6 },
    },
    body: {
      family: 'Source Sans 3',
      weight: 400,
      italic: false,
      lineHeight: 1.7,
      letterSpacing: 0.005,
      textTransform: 'none',
      clamp: { minRem: 1.0, preferredVw: 1.2, maxRem: 1.125 },
    },
  },
];

export const DEFAULT_COPY: SpecimenCopy = {
  kicker: 'Issue 14 · Typographic Monograph',
  headlineStart: 'Architecture of the',
  headlineAccent: 'quiet',
  headlineEnd: 'letterform.',
  subhead:
    'A disciplined study in proportion, optical rhythm, and fluid typographic scales crafted for editorial systems and modern interfaces.',
  bodyLead:
    'Good typography rarely announces itself with ornament. Instead, it establishes a calm spatial cadence where contrast between hairline serifs and neutral grotesques guides the reader effortlessly from headline to footnote.',
  bodySecond:
    'When paired with fluid CSS clamp() scales, a single typographic system adapts gracefully from compact pocket viewports to wide architectural spreads without abrupt breakpoint jumps or orphaned lines.',
};

export function getFontFallbackStack(family: string): string {
  const option = FONT_MAP[family];
  if (!option) return `'${family}', sans-serif`;
  if (option.category === 'serif') {
    return `'${family}', Georgia, 'Times New Roman', serif`;
  }
  if (option.category === 'monospace') {
    return `'${family}', ui-monospace, SFMono-Regular, Menlo, monospace`;
  }
  return `'${family}', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
}
